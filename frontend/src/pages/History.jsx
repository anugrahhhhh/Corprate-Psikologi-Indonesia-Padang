import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { Calendar, Clock, ChevronRight, History as HistoryIcon, Activity, FileText } from 'lucide-react';
import api from '../api/axios';

const History = () => {
  const navigate = useNavigate();
  const [myBookings, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    try {
      const { data } = await api.get('/bookings/my');
      setMyBookings(data);
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  const processPayment = async (booking) => {
    if (!booking) return;
    try {
      const { data } = await api.get(`/bookings/${booking.id}/payment-token`);
      if (data.success) {
        window.snap.pay(data.token, {
          onSuccess: () => { fetchMyBookings(); },
          onPending: () => { fetchMyBookings(); },
          onError: () => { fetchMyBookings(); },
          onClose: () => { fetchMyBookings(); }
        });
      }
    } catch (err) {
      console.error('Payment system error', err);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream/30 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 space-y-12 max-w-7xl mx-auto w-full">
          <div className="space-y-10">
            <div className="flex items-center gap-5 bg-white/50 p-6 rounded-[2.5rem] border border-brand-blue/10 backdrop-blur-sm shadow-sm">
              <div className="p-4 rounded-2xl bg-brand-blue text-white shadow-lg shadow-brand-blue/20">
                <HistoryIcon size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Riwayat Konsultasi</h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Clinical appointment tracking</p>
              </div>
            </div>
            
            <div className="bg-white rounded-[3.5rem] border-2 border-slate-100 shadow-2xl overflow-hidden min-h-[600px] relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/[0.02] rounded-full -mr-32 -mt-32"></div>
              {loading ? (
                <div className="h-full flex items-center justify-center py-48">
                  <div className="w-8 h-8 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : myBookings.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center py-48 text-center space-y-8 relative z-10">
                  <div className="w-24 h-24 bg-brand-soft-blue/30 rounded-[3rem] flex items-center justify-center border border-brand-blue/10 shadow-inner">
                    <Calendar size={42} className="text-brand-blue/30" strokeWidth={1.5} />
                  </div>
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] italic">No active clinical records found.</p>
                </div>
              ) : (
                <div className="divide-y-2 divide-slate-50 relative z-10">
                  {myBookings.map((b) => (
                    <div 
                      key={b.id} 
                      onClick={() => navigate(`/user/session/${b.id}`)}
                      className="p-10 hover:bg-brand-cream/10 transition-all flex flex-col md:flex-row md:items-center justify-between group gap-8 cursor-pointer"
                    >
                      <div className="flex gap-8 items-center">
                        <div className={`p-5 rounded-3xl bg-brand-soft-blue/30 text-brand-blue group-hover:bg-brand-blue group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all border border-brand-blue/5 shadow-sm`}>
                          <Activity size={32} strokeWidth={2.5} />
                        </div>
                        <div className="space-y-2">
                          <p className="text-xl font-black text-slate-900 uppercase tracking-tight leading-none italic group-hover:text-brand-blue transition-colors">{b.service?.name || 'Clinical Service'}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{b.psychologist?.full_name || 'Professional Practitioner'}</p>
                          <div className="flex flex-wrap items-center gap-6 text-[11px] font-black text-slate-500 uppercase tracking-widest opacity-70">
                            <span className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
                              <Calendar size={16} className="text-brand-blue" /> {new Date(b.booking_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                            <span className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
                              <Clock size={16} className="text-brand-blue" /> {b.start_time} - {b.end_time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-8 self-end md:self-center">
                        <div className="flex flex-col items-end gap-3">
                           <span className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border-2 shadow-lg transition-all italic ${
                              b.status === 'pending_payment' ? 'bg-amber-100 text-amber-600 border-amber-200' :
                              b.status === 'paid' ? 'bg-brand-green text-white border-white/20 shadow-brand-green/40' :
                              b.status === 'confirmed' ? 'bg-brand-blue text-white border-white/20 shadow-brand-blue/40' :
                              b.status === 'finished' ? 'bg-slate-900 text-white border-white/20 shadow-slate-900/40' :
                              'bg-slate-100 text-slate-500 border-slate-200'
                            }`}>
                              {b.status === 'paid' ? 'Sesi Siap' : b.status === 'pending_payment' ? 'Menunggu Pembayaran' : b.status === 'confirmed' ? 'Dikonfirmasi' : b.status === 'finished' ? 'Selesai' : b.status.replace('_', ' ')}
                            </span>
                            {b.status === 'finished' && (
                              <span className="text-[9px] font-black text-brand-blue uppercase tracking-widest flex items-center gap-1 italic animate-pulse">
                                <FileText size={12} /> Lihat Hasil Sesi
                              </span>
                            )}
                            {b.status === 'pending_payment' && (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  processPayment(b);
                                }} 
                                className="px-8 py-4 bg-brand-blue text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-slate-900 transition-all shadow-2xl active:scale-95 italic border-2 border-white/40"
                              >
                                Bayar Sekarang
                              </button>
                            )}
                        </div>
                        <ChevronRight size={24} className="text-slate-200 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default History;
