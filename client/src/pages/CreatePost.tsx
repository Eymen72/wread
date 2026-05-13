import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';

export default function CreatePost() {
  const navigate = useNavigate();

  function handleSuccess() {
    navigate('/');
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-xl font-extrabold text-gray-900 tracking-tight mb-6">Yeni Gönderi</h1>
      <PostForm onSuccess={handleSuccess} />
    </div>
  );
}
