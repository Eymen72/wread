import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import Profile from './pages/Profile';
import ProfileAbout from './pages/ProfileAbout';
import EditProfile from './pages/EditProfile';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="text-center py-10 text-gray-500">Yükleniyor...</div>;
  if (!user) return <Navigate to="/giris" replace />;
  return <>{children}</>;
}

function GuestRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="text-center py-10 text-gray-500">Yükleniyor...</div>;
  if (user) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gonderi/:id" element={<PostDetail />} />
        <Route
          path="/giris"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/kayit"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />
        <Route
          path="/yeni-gonderi"
          element={
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          }
        />
        <Route path="/profil" element={<Profile />} />
        <Route path="/profil/hakkimda" element={<ProfileAbout />} />
        <Route
          path="/profil/duzenle"
          element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          }
        />
        <Route path="/kullanici/:id" element={<Profile />} />
        <Route path="/kullanici/:id/hakkimda" element={<ProfileAbout />} />
      </Routes>
    </div>
  );
}
