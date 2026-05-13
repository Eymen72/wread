import { Link } from 'react-router-dom';
import { Post } from '../types';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

interface PostCardProps {
  post: Post;
  onDelete?: (id: number) => void;
}

export default function PostCard({ post, onDelete }: PostCardProps) {
  const { user } = useAuth();

  async function handleDelete() {
    if (!confirm('Bu gönderiyi silmek istediğinize emin misiniz?')) return;
    try {
      await api.posts.delete(post.id);
      onDelete?.(post.id);
    } catch (err: any) {
      alert(err.message || 'Silme işlemi başarısız');
    }
  }

  const commentCount = post._count?.comments ?? post.comments?.length ?? 0;
  const canDelete = user?.id === post.authorId;

  const dateStr = new Date(post.createdAt).toLocaleDateString('tr-TR');

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200/80 hover:shadow-md hover:-translate-y-0.5 transition duration-200 mb-4 group">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-gray-900 leading-snug">
          <Link to={`/gonderi/${post.id}`} className="hover:text-blue-600 transition">
            {post.title}
          </Link>
        </h3>
        {canDelete && (
          <button
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded-lg ml-2 shrink-0 transition"
            title="Sil"
          >
            Sil
          </button>
        )}
      </div>
      <p className="text-gray-600 text-sm mt-2 mb-3 whitespace-pre-wrap leading-relaxed">{post.content}</p>
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt="{{post_image}}"
          className="h-auto max-h-64 mx-auto object-contain rounded-lg mb-3 border border-gray-100"
          loading="lazy"
        />
      )}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <Link
          to={`/kullanici/${post.authorId}`}
          className="text-sm font-medium text-gray-600 hover:text-blue-600 transition"
        >
          {post.author.username}
        </Link>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>{dateStr}</span>
          <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
            {commentCount} Yorum
          </span>
        </div>
      </div>
    </div>
  );
}
