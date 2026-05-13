import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white/80 backdrop-blur border-b border-gray-200/80 sticky top-0 z-50">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-blue-600 hover:text-blue-700 transition">
          WRead
        </Link>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/yeni-gonderi"
                className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg shadow-sm hover:shadow transition active:scale-95"
                title="Yeni Gönderi"
              >
                + Yeni
              </Link>
              <Link
                to="/profil/hakkimda"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 border border-gray-200 hover:border-blue-300 px-3 py-1.5 rounded-lg transition"
              >
                Profil
              </Link>
              <button
                onClick={logout}
                className="text-sm font-medium text-gray-400 hover:text-red-600 px-2 py-1.5 transition"
              >
                Çıkış
              </button>
            </>
          ) : (
            <>
              <Link
                to="/giris"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition"
              >
                Giriş Yap
              </Link>
              <Link
                to="/kayit"
                className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm hover:shadow transition active:scale-95"
              >
                Kayıt Ol
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
