import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UserProfile } from '../types';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';

export default function ProfileAbout() {
  const { id } = useParams<{ id?: string }>();
  const { user: me } = useAuth();

  const isMe = !id || (me && me.id.toString() === id);
  const userId = id ? parseInt(id, 10) : me?.id ?? 0;

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    const fetch = async () => {
      try {
        const data = isMe ? await api.users.me() : await api.users.get(userId);
        setProfile(data);
      } catch (err: any) {
        setError(err.message || 'Profil yüklenemedi');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [userId, isMe]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6 text-center text-gray-500">
        Yükleniyor...
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-red-100 text-red-700 p-4 rounded text-sm mb-4">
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
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 overflow-hidden">
        <div className="h-36 bg-blue-600" />
        <div className="px-8 pb-8 relative">
          <div className="absolute -top-16 left-8">
            <div className="p-1.5 bg-white rounded-full shadow-lg">
              <Avatar name={profile.username} src={profile.avatarUrl} size={120} />
            </div>
          </div>

          <div className="pt-20 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">{profile.username}</h1>
              {profile.email && (
                <p className="text-sm text-gray-400 mt-0.5">{profile.email}</p>
              )}
            </div>
            {isMe && (
              <Link
                to="/profil/duzenle"
                className="self-start text-sm font-medium border border-gray-200 hover:border-blue-300 text-gray-600 hover:text-blue-600 px-4 py-2 rounded-xl transition shadow-sm hover:shadow"
              >
                Düzenle
              </Link>
            )}
          </div>

          {profile.bio ? (
            <p className="text-gray-700 text-sm mt-4 leading-relaxed">{profile.bio}</p>
          ) : (
            <p className="text-gray-400 text-sm mt-4 italic">[NO_DATA_AVAILABLE]</p>
          )}
          <p className="text-xs text-gray-400 mt-3">
            Katılım: {new Date(profile.createdAt).toLocaleDateString('tr-TR')}
          </p>

          <div className="flex gap-8 mt-6 border-t border-gray-100 pt-5">
            <div className="flex items-center gap-2">
              <div className="text-xl font-extrabold text-gray-900">{profile._count.posts}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Gönderi</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xl font-extrabold text-gray-900">{profile._count.comments}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Yorum</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
