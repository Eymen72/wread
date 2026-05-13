import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Post, Comment } from '../types';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const postId = parseInt(id, 10);
      const [postData, commentData] = await Promise.all([
        api.posts.get(postId),
        api.comments.list(postId),
      ]);
      setPost(postData);
      setComments(commentData);
    } catch (err: any) {
      setError(err.message || 'Veri alınamadı');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  function handleCommentDelete(commentId: number) {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  }

  function handleCommentSuccess() {
    if (!id) return;
    api.comments.list(parseInt(id, 10)).then(setComments).catch(() => {});
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6 text-center text-gray-500">
        Yükleniyor...
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-red-100 text-red-700 p-4 rounded text-sm mb-4">
          {error || 'Gönderi bulunamadı'}
        </div>
        <Link to="/" className="text-blue-600 hover:underline text-sm">
          Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-600 mb-4 transition">
        ← Ana Sayfa
      </Link>

      <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 leading-snug mb-3">{post.title}</h1>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
          <Link to={`/kullanici/${post.authorId}`} className="font-medium text-gray-600 hover:text-blue-600 transition">
            {post.author.username}
          </Link>
          <span>•</span>
          <span>{new Date(post.createdAt).toLocaleDateString('tr-TR')}</span>
        </div>
        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{post.content}</p>
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt="{{post_image}}"
            className="h-auto max-h-96 mx-auto object-contain rounded-xl mt-5 border border-gray-100"
          />
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Yorumlar</h2>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-medium">
            {comments.length}
          </span>
        </div>
        <div className="px-6 py-5">
          {user && <CommentForm postId={post.id} onSuccess={handleCommentSuccess} />}
          <CommentList comments={comments} onDelete={handleCommentDelete} />
        </div>
      </div>
    </div>
  );
}
