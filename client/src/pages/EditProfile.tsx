import { useEffect, useState, FormEvent, ChangeEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';

export default function EditProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    api.users
      .me()
      .then((data) => {
        setBio(data.bio || '');
        setCurrentAvatarUrl(data.avatarUrl || undefined);
      })
      .catch(() => setError('Profil bilgileri alınamadı'))
      .finally(() => setLoading(false));
  }, [user]);

  function handleAvatarChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    setAvatar(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  }

  function removeAvatar() {
    setAvatar(null);
    setPreview(null);
    setCurrentAvatarUrl(undefined);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('bio', bio);
      if (avatar) {
        formData.append('avatar', avatar);
      }
      await api.users.update(formData);
      navigate('/profil');
    } catch (err: any) {
      setError(err.message || 'Güncelleme başarısız');
    } finally {
      setSaving(false);
    }
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6 text-center text-gray-500">
        Giriş yapmanız gerekiyor.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6 text-center text-gray-500">
        Yükleniyor...
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-xl font-extrabold text-gray-900 tracking-tight mb-6">Profili Düzenle</h1>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-5 text-sm border border-red-100">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm space-y-6">
        <div className="flex flex-col items-center gap-4">
          <div className="p-1 bg-gray-50 rounded-full">
            <Avatar
              name={user.username}
              src={preview || currentAvatarUrl}
              size={100}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="cursor-pointer text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-sm hover:shadow transition active:scale-[0.98]">
              Fotoğraf Seç
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </label>
            {(preview || currentAvatarUrl) && (
              <button
                type="button"
                onClick={removeAvatar}
                className="text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-xl transition"
              >
                Kaldır
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Hakkımda
          </label>
          <textarea
            placeholder="{{bio_content}}"
            maxLength={500}
            rows={4}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 resize-none bg-gray-50/50 transition"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          <div className="text-right text-xs text-gray-400 mt-1.5 font-medium">{bio.length}/500</div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link to="/profil/hakkimda" className="text-sm font-medium text-gray-500 hover:text-gray-800 transition">
            İptal
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-sm hover:shadow transition active:scale-[0.98] disabled:opacity-50"
          >
            {saving ? 'Kaydediliyor...' : 'Kaydet'}
          </button>
        </div>
      </form>
    </div>
  );
}
