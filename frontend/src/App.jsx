import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AdminLogin from './pages/AdminLogin';
import PsikologLogin from './pages/PsikologLogin';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import Booking from './pages/Booking';
import History from './pages/History';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminKnowledge from './pages/AdminKnowledge';
import AdminBookings from './pages/AdminBookings';
import AdminSettings from './pages/AdminSettings';
import PsikologDashboard from './pages/PsikologDashboard';
import PsikologSchedule from './pages/PsikologSchedule';
import PsikologSession from './pages/PsikologSession';
import LandingPage from './pages/LandingPage';
import FiturDigital from './pages/FiturDigital';
import LayananBiro from './pages/LayananBiro';
import Keunggulan from './pages/Keunggulan';
import KontakJadwal from './pages/KontakJadwal';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import AdminArticles from './pages/AdminArticles';
import PsikologArticles from './pages/PsikologArticles';
import AdminLanding from './pages/AdminLanding';
import AdminSchedule from './pages/AdminSchedule';
import AdminPsikolog from './pages/AdminPsikolog';
import UserSessionDetail from './pages/UserSessionDetail';
import ProtectedRoute from './components/ProtectedRoute';
import useAuthStore from './store/useAuthStore';
import api from './api/axios';

import { Toaster } from 'react-hot-toast';

function App() {
  const { theme, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth(api);
  }, [checkAuth]);

  useEffect(() => {
    if (!sessionStorage.getItem('sessionStarted')) {
      sessionStorage.setItem('sessionStarted', 'true');
    }
  }, []);


  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme || 'default');
  }, [theme]);

  return (
    <Router>
      <Toaster position="top-right" reverseOrder={false} />
      <div className="min-h-screen transition-colors duration-500 bg-theme-bg">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/psikolog/login" element={<PsikologLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          
          <Route element={<ProtectedRoute allowedRoles={['user']} />}>
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/history" element={<History />} />
            <Route path="/user/session/:bookingId" element={<UserSessionDetail />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['user', 'psikolog', 'admin']} />}>
            <Route path="/chat" element={<Chat />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/knowledge" element={<AdminKnowledge />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/schedule" element={<AdminSchedule />} />
            <Route path="/admin/psychologists" element={<AdminPsikolog />} />
            <Route path="/admin/articles" element={<AdminArticles />} />
            <Route path="/admin/landing" element={<AdminLanding />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['psikolog']} />}>
            <Route path="/psikolog/dashboard" element={<PsikologDashboard />} />
            <Route path="/psikolog/schedule" element={<PsikologSchedule />} />
            <Route path="/psikolog/session/:id" element={<PsikologSession />} />
            <Route path="/psikolog/articles" element={<PsikologArticles />} />
          </Route>

          <Route path="/" element={<LandingPage />} />
          <Route path="/fitur" element={<FiturDigital />} />
          <Route path="/layanan" element={<LayananBiro />} />
          <Route path="/keunggulan" element={<Keunggulan />} />
          <Route path="/kontak" element={<KontakJadwal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
