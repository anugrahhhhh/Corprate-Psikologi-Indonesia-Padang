import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageCircle, FileText, Calendar, History, ChevronRight, User, LogOut, Settings, Loader2, AlertCircle, ShieldCheck, Activity, ArrowUpRight, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [bookingHistory, setBookingHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'user') {
      navigate('/');
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      const [bookingRes] = await Promise.all([
        api.get('/bookings/my').catch(() => ({ data: [] }))
      ]);
      setBookingHistory(bookingRes.data || []);
    } catch (err) {
      setError('Gagal memuat data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    {
      id: 'chat',
      title: 'AI Consultation',
      description: 'Dukungan instan dari asisten AI klinis kami',
      icon: MessageCircle,
      color: 'brand-blue',
      link: '/chat',
    },
    {
      id: 'booking',
      title: 'Book Psychologist',
      description: 'Jadwalkan sesi dengan para ahli profesional',
      icon: Calendar,
      color: 'brand-blue',
      link: '/booking',
    },
    {
      id: 'history',
      title: 'Session History',
      description: 'Tinjau riwayat konsultasi dan kemajuan Anda',
      icon: History,
      color: 'slate',
      link: '/history',
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 size={40} className="animate-spin text-brand-blue mx-auto" />
          <p className="text-slate-500 text-sm font-black uppercase tracking-widest">Synchronizing...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream/30 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 space-y-10 max-w-7xl mx-auto w-full">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-10 bg-slate-900 p-10 rounded-[3rem] border-4 border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-brand-blue/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="relative z-10 space-y-2">
              <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">Welcome back, {user?.full_name?.split(' ')[0] || 'Member'}</h1>
              <p className="text-brand-soft-blue text-sm font-bold italic opacity-90 tracking-tight leading-relaxed">Here is an overview of your mental health journey.</p>
            </div>
            <Link to="/profile" className="flex items-center gap-4 bg-brand-blue text-white px-8 py-4 rounded-2xl shadow-2xl shadow-brand-blue/30 hover:bg-white hover:text-brand-blue transition-all text-xs font-black uppercase tracking-[0.2em] italic border-2 border-white/20 relative z-10">
              <Settings size={20} className="group-hover:rotate-90 transition-transform" strokeWidth={2.5} />
              <span>Settings</span>
            </Link>
          </header>

          {/* Core Services Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.link)}
                  className="group bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-left flex flex-col h-full overflow-hidden relative"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-brand-soft-blue text-brand-blue flex items-center justify-center mb-8 group-hover:bg-brand-blue group-hover:text-white transition-all shadow-sm border border-brand-blue/5`}>
                    <Icon size={32} />
                  </div>
                  <div className="flex-1 space-y-3">
                    <h3 className="font-black text-brand-blue uppercase text-sm tracking-tight group-hover:translate-x-1 transition-transform italic">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-bold italic">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-brand-blue transition-colors italic">
                    <span>Explore</span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Recent Sessions */}
            <section className="lg:col-span-2 space-y-8">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic">Recent Appointments</h2>
                <Link to="/booking" className="text-[9px] font-black text-brand-blue hover:text-slate-900 uppercase tracking-[0.3em] bg-brand-soft-blue/50 px-4 py-2 rounded-xl transition-all border border-brand-blue/5 italic">View All</Link>
              </div>

              <div className="bg-white rounded-[3rem] border-2 border-slate-100 shadow-xl overflow-hidden min-h-[300px]">
                {bookingHistory.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center py-24 text-center space-y-6">
                    <div className="w-20 h-20 bg-brand-soft-blue/30 rounded-[2.5rem] flex items-center justify-center">
                      <Calendar size={32} className="text-brand-blue/30" />
                    </div>
                    <div className="max-w-[220px] space-y-2">
                      <p className="text-sm font-black text-slate-900 uppercase tracking-tight italic leading-none">No appointments yet</p>
                      <p className="text-[11px] text-slate-500 font-bold italic">Mulai perjalanan Anda dengan menjadwalkan sesi.</p>
                      <button onClick={() => navigate('/booking')} className="mt-8 px-8 py-3 bg-brand-blue text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-slate-900 transition-all active:scale-95 shadow-xl border border-white/20">Book Now</button>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-50">
                    {bookingHistory.slice(0, 3).map((booking, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => navigate(`/user/session/${booking.id}`)}
                        className="p-10 hover:bg-brand-cream/10 transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <div className="flex items-center gap-6">
                          <div className="p-4 bg-brand-soft-blue/20 rounded-2xl text-brand-blue group-hover:bg-white group-hover:shadow-md transition-all border border-brand-blue/5">
                            <Activity size={26} />
                          </div>
                          <div className="space-y-1.5">
                            <p className="text-base font-black text-slate-800 uppercase tracking-tight leading-none group-hover:text-brand-blue transition-colors italic">{booking.service?.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{booking.psychologist?.full_name || 'Professional Practitioner'}</p>
                            <div className="flex items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-widest italic opacity-70">
                              <span className="flex items-center gap-1.5">
                                <Calendar size={14} className="text-brand-blue" /> {booking.booking_date ? new Date(booking.booking_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '-'}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Clock size={14} className="text-brand-blue" /> {booking.start_time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm transition-all ${
                            booking.status === 'finished' ? 'bg-brand-soft-green text-brand-green border-brand-green/20' :
                            booking.status === 'confirmed' ? 'bg-brand-blue text-white border-brand-blue/20' :
                            booking.status === 'paid' ? 'bg-brand-soft-blue text-brand-blue border-brand-blue/20' :
                            booking.status === 'pending_payment' ? 'bg-brand-soft-red text-brand-red border-brand-red/20' :
                            booking.status === 'cancelled' || booking.status === 'expired' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                            'bg-brand-soft-cream text-slate-700 border-brand-soft-cream/50'
                          }`}>
                            {booking.status.replace('_', ' ')}
                          </span>
                          <ChevronRight size={22} className="text-slate-200 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Support Information */}
            <section className="space-y-8">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic px-2">Daily Support</h2>
              <div className="bg-brand-blue rounded-[3rem] p-10 text-white shadow-2xl space-y-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-1000"></div>
                
                <div className="space-y-6 relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 italic">Inspirational Note</p>
                  <div className="space-y-4">
                    <p className="text-2xl font-black tracking-tighter uppercase italic leading-tight">Your mental health is a priority. Your happiness is an essential. Your self-care is a necessity.</p>
                    <p className="text-xs text-white/60 font-bold leading-relaxed italic">Kami di sini untuk mendengarkan dan mendukung perjalanan emosional Anda setiap hari.</p>
                  </div>
                </div>

                <div className="pt-10 border-t border-white/10 flex items-center gap-4 relative z-10">
                   <div className="w-3 h-3 bg-brand-green rounded-full shadow-[0_0_20px_rgba(34,197,94,1)] animate-pulse"></div>
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 italic">24/7 Emotional Support</span>
                </div>

                <button 
                  onClick={() => navigate('/chat')}
                  className="w-full py-6 bg-white text-brand-blue rounded-[2rem] font-black uppercase tracking-[0.2em] text-[11px] hover:bg-brand-cream transition-all shadow-2xl active:scale-95 relative z-10 italic border border-white shadow-brand-blue/20"
                >
                  Start Consultation
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;