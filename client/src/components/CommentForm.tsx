import { useState, FormEvent } from 'react';
import { api } from '../api';

interface CommentFormProps {
  postId: number;
  onSuccess: () => void;
}

export default function CommentForm({ postId, onSuccess }: CommentFormProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.comments.create(postId, { content });
      setContent('');
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Yorum eklenemedi');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-xl text-sm border border-red-100">{error}</div>
      )}
      <textarea
        placeholder="{{comment_content}}"
        required
        maxLength={2000}
        rows={3}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 resize-none text-sm bg-gray-50/50 transition"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-xl shadow-sm hover:shadow transition active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? 'Gönderiliyor...' : 'Yorum Yap'}
        </button>
      </div>
    </form>
  );
}
