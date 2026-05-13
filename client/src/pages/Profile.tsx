import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UserProfile, Post } from '../types';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { id } = useParams<{ id?: string }>();
  const { user: me } = useAuth();

  const isMe = !id || (me && me.id.toString() === id);
  const userId = id ? parseInt(id, 10) : me?.id ?? 0;

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProfile = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [profileData, postsData] = await Promise.all([
        isMe ? api.users.me() : api.users.get(userId),
        api.users.posts(userId),
      ]);
      setProfile(profileData);
      setPosts(postsData);
    } catch (err: any) {
      setError(err.message || 'Profil yüklenemedi');
    } finally {
      setLoading(false);
    }
  }, [userId, isMe]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  function handleDelete(id: number) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center text-gray-400">
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Yükleniyor...
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm mb-4 border border-red-100">
          {error || 'Profil bulunamadı'}
        </div>
        <Link to="/" className="text-blue-600 hover:underline text-sm">
          Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
          {isMe ? 'Gönderilerim' : `${profile.username}`}
        </h2>
        {isMe && (
          <Link
            to="/yeni-gonderi"
            className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg shadow-sm hover:shadow transition active:scale-95"
          >
            + Yeni
          </Link>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-200/80">
          <div className="text-4xl mb-3">📝</div>
          <div className="text-gray-400 text-sm font-medium">[NO_DATA_AVAILABLE]</div>
        </div>
      ) : (
        <div className="space-y-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={isMe ? handleDelete : undefined} />
          ))}
        </div>
      )}
    </div>
  );
}
