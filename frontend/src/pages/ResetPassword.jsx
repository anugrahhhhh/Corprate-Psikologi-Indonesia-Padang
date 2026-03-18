import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axios';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setError('Token reset tidak ditemukan atau tidak valid. Silakan minta link reset baru dari halaman Lupa Password.');
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setError('Sesi reset password tidak valid.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Password konfirmasi tidak cocok');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      await api.post('/auth/reset-password', 
        { password },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.msg || 'Gagal mengatur ulang password. Link mungkin sudah kedaluwarsa.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background orbs */}
      <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-blue-200/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl shadow-blue-200/50 p-12 border border-white">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-tight">
              Reset Password
            </h1>
            <p className="text-slate-500 mt-3 font-medium opacity-80 leading-relaxed">Buat password baru yang aman untuk akun Anda</p>
          </div>
          
          {error && <div className="bg-red-50/50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 text-center">{error}</div>}
          {success && <div className="bg-emerald-50/50 text-emerald-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-emerald-100 text-center">Berhasil! Password Anda telah diubah.</div>}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Password Baru</label>
              <input
                type="password"
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-bold text-slate-800"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Konfirmasi Password</label>
              <input
                type="password"
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-bold text-slate-800"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading || success || !token}
              className="w-full bg-blue-700 text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-blue-800 transition-all duration-300 shadow-xl shadow-blue-200 hover:shadow-blue-300 disabled:bg-slate-300 disabled:shadow-none mt-4 flex items-center justify-center gap-3"
            >
              {loading ? (
                'Menyimpan...'
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                  </svg>
                  Perbarui Password
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
