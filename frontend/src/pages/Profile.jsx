import { useState, useEffect } from 'react';
import api from '../api/axios';
import { User, Mail, Phone, Lock, Save, Camera, AlertCircle, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';

const Profile = () => {
  const { user: authUser, setAuth } = useAuthStore();
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone_number: '',
    password: '',
    profile_picture: null
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get('/auth/me');
      setFormData({
        full_name: data.full_name || '',
        email: data.email || '',
        phone_number: data.phone_number || '',
        password: '',
        profile_picture: null
      });
      if (data.profile_picture) {
        setPreview(`http://localhost:5000/uploads/${data.profile_picture}`);
      }
    } catch (err) {
      setError('Gagal memuat profil');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profile_picture: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    
    try {
      const data = new FormData();
      data.append('full_name', formData.full_name);
      data.append('email', formData.email);
      data.append('phone_number', formData.phone_number);
      if (formData.password) data.append('password', formData.password);
      if (formData.profile_picture) data.append('profile_picture', formData.profile_picture);
      
      const response = await api.patch('/auth/profile/update', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setMessage('Profil Berhasil Diperbarui!');
      setFormData(prev => ({ ...prev, password: '', profile_picture: null }));
      
      // Update global auth state
      const token = localStorage.getItem('token');
      setAuth(response.data.user, token);
      
      if (response.data.user.profile_picture) {
        setPreview(`http://localhost:5000/uploads/${response.data.user.profile_picture}`);
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Gagal memperbarui profil');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-sky-100 flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-sky-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-sky-100 flex flex-col font-sans antialiased relative overflow-hidden">
      {/* Decorative Blue Orbs */}
      <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-sky-400/30 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-sky-200/50 via-white to-primary-100/50 opacity-60"></div>

      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-10 flex flex-col items-center justify-center">
          <div className="max-w-3xl w-full">
            <div className="bg-white/95 backdrop-blur-2xl rounded-5xl shadow-2xl border border-sky-100 overflow-hidden animate-in fade-in zoom-in duration-1000">
              <div className="bg-sky-600 p-12 text-white relative">
                <div className="relative z-10 space-y-2">
                  <h1 className="text-4xl font-black uppercase tracking-tighter">Kelola Profil</h1>
                  <p className="text-sky-100 font-black tracking-tight opacity-90 text-xs uppercase tracking-widest">Personal Identity & Secure Node</p>
                </div>
                
                {/* Profile Picture Upload */}
                <div className="absolute right-12 -bottom-16 z-20">
                  <div className="relative group">
                    <div className="w-44 h-44 rounded-full border-8 border-white shadow-2xl overflow-hidden bg-sky-50 flex items-center justify-center">
                      {preview ? (
                        <img src={preview} alt="Profile" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-sky-200 bg-sky-50">
                          <User size={72} strokeWidth={1.5} />
                        </div>
                      )}
                    </div>
                    <label className="absolute bottom-2 right-2 w-12 h-12 bg-sky-800 text-white rounded-full flex items-center justify-center cursor-pointer shadow-2xl hover:bg-sky-900 transition-all group-hover:scale-110 border-4 border-white active:scale-95">
                      <Camera size={24} strokeWidth={2.5} />
                      <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                    </label>
                  </div>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="p-12 pt-24 space-y-10">
                {error && (
                  <div className="bg-red-50 text-red-600 p-6 rounded-3xl text-sm font-black flex items-center gap-4 border border-red-100 animate-in slide-in-from-top-4 shadow-sm">
                    <AlertCircle size={24} strokeWidth={2.5} /> {error}
                  </div>
                )}
                {message && (
                  <div className="bg-emerald-50 text-emerald-600 p-6 rounded-3xl text-sm font-black flex items-center gap-4 border border-emerald-100 animate-in slide-in-from-top-4 shadow-sm">
                    <CheckCircle size={24} strokeWidth={2.5} /> {message}
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[11px] font-black text-sky-600 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                      <User size={14} strokeWidth={3} /> Nama Lengkap
                    </label>
                    <input
                      className="w-full px-8 py-5 bg-sky-50 border border-sky-100 rounded-3xl focus:ring-8 focus:ring-sky-200/30 focus:bg-white transition-all outline-none text-base font-black text-sky-900 placeholder:text-sky-300 shadow-inner"
                      value={formData.full_name}
                      onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                      placeholder="Nama Lengkap Anda"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[11px] font-black text-sky-600 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                      <Mail size={14} strokeWidth={3} /> Email Secure
                    </label>
                    <input
                      type="email"
                      className="w-full px-8 py-5 bg-sky-50 border border-sky-100 rounded-3xl focus:ring-8 focus:ring-sky-200/30 focus:bg-white transition-all outline-none text-base font-black text-sky-900 placeholder:text-sky-300 shadow-inner"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="email@example.com"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[11px] font-black text-sky-600 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                      <Phone size={14} strokeWidth={3} /> Nomor WhatsApp
                    </label>
                    <input
                      className="w-full px-8 py-5 bg-sky-50 border border-sky-100 rounded-3xl focus:ring-8 focus:ring-sky-200/30 focus:bg-white transition-all outline-none text-base font-black text-sky-900 placeholder:text-sky-300 shadow-inner"
                      value={formData.phone_number}
                      onChange={(e) => setFormData({...formData, phone_number: e.target.value})}
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[11px] font-black text-sky-600 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                      <Lock size={14} strokeWidth={3} /> Kata Sandi Baru
                    </label>
                    <input
                      type="password"
                      className="w-full px-8 py-5 bg-sky-50 border border-sky-100 rounded-3xl focus:ring-8 focus:ring-sky-200/30 focus:bg-white transition-all outline-none text-base font-black text-sky-900 placeholder:text-sky-300 shadow-inner"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      placeholder="Kosongkan jika tetap"
                    />
                  </div>
                </div>

                <div className="pt-10 border-t border-sky-50">
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-sky-600 text-white py-6 rounded-4xl font-black hover:bg-sky-700 transition-all shadow-2xl shadow-sky-300/50 flex items-center justify-center gap-4 uppercase tracking-widest text-xs active:scale-[0.97] disabled:bg-sky-200 disabled:shadow-none group"
                  >
                    {saving ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Menyinkronkan...
                      </div>
                    ) : (
                      <>
                        <Save size={24} strokeWidth={3} className="group-hover:rotate-12 transition-transform" />
                        Simpan Perubahan Profil
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
