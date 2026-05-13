import { Link } from 'react-router-dom';
import { Comment } from '../types';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

interface CommentListProps {
  comments: Comment[];
  onDelete: (id: number) => void;
}

export default function CommentList({ comments, onDelete }: CommentListProps) {
  const { user } = useAuth();

  async function handleDelete(id: number) {
    if (!confirm('Bu yorumu silmek istediğinize emin misiniz?')) return;
    try {
      await api.comments.delete(id);
      onDelete(id);
    } catch (err: any) {
      alert(err.message || 'Silme işlemi başarısız');
    }
  }

  if (comments.length === 0) {
    return (
      <div className="text-sm text-gray-400 py-6 text-center font-medium">[NO_DATA_AVAILABLE]</div>
    );
  }

  return (
    <div className="space-y-3 mt-5">
      {comments.map((c) => (
        <div key={c.id} className="bg-gray-50/80 p-4 rounded-xl border border-gray-100/80 group hover:bg-gray-50 transition">
          <div className="flex items-start justify-between">
            <Link
              to={`/kullanici/${c.authorId}`}
              className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition"
            >
              {c.author.username}
            </Link>
            {user?.id === c.authorId && (
              <button
                onClick={() => handleDelete(c.id)}
                className="opacity-0 group-hover:opacity-100 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded-lg transition"
                title="Sil"
              >
                Sil
              </button>
            )}
          </div>
          <p className="text-sm text-gray-700 mt-1.5 whitespace-pre-wrap leading-relaxed">{c.content}</p>
          <span className="text-xs text-gray-400 mt-2 block">
            {new Date(c.createdAt).toLocaleDateString('tr-TR')}
          </span>
        </div>
      ))}
    </div>
  );
}
