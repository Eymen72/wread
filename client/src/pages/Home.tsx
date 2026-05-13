import { useEffect, useState, useCallback } from 'react';
import { Post } from '../types';
import { api } from '../api';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.posts.list();
      setPosts(data);
    } catch (err: any) {
      setError(err.message || 'Gönderiler alınamadı');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  function handleDelete(id: number) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Ana Sayfa</h1>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 text-sm border border-red-100">{error}</div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20 text-gray-400">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-2" />
          Yükleniyor...
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-200/80">
          <div className="text-4xl mb-3">📝</div>
          <div className="text-gray-400 text-sm font-medium">[NO_DATA_AVAILABLE]</div>
        </div>
      ) : (
        <div className="space-y-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
