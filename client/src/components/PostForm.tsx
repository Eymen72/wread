import { useState, FormEvent, ChangeEvent } from 'react';
import { api } from '../api';

interface PostFormProps {
  onSuccess: () => void;
}

export default function PostForm({ onSuccess }: PostFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    setImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  }

  function removeImage() {
    setImage(null);
    setPreview(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      if (image) {
        formData.append('image', image);
      }
      await api.posts.create(formData);
      setTitle('');
      setContent('');
      setImage(null);
      setPreview(null);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Gönderi paylaşılamadı');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm">
      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-5 text-sm border border-red-100">{error}</div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Başlık"
            required
            maxLength={200}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 bg-gray-50/50 transition font-medium"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <textarea
            placeholder="{{post_content}}"
            required
            maxLength={5000}
            rows={4}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 resize-none bg-gray-50/50 transition"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Görsel (İsteğe Bağlı)</label>
          <label className="cursor-pointer inline-flex items-center text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl transition">
            <span>Fotoğraf Seç</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
          {preview && (
            <div className="relative mt-4 inline-block">
              <img src={preview} alt="{{preview}}" className="max-h-48 rounded-xl border border-gray-100 object-cover" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white text-xs rounded-full w-7 h-7 flex items-center justify-center shadow-sm transition"
              >
                ×
              </button>
            </div>
          )}
        </div>
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl shadow-sm hover:shadow transition active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? 'Paylaşılıyor...' : 'Paylaş'}
          </button>
        </div>
      </form>
    </div>
  );
}
