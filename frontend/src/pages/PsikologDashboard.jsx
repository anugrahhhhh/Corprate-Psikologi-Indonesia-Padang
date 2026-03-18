import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Check, X, AlertCircle, Calendar, User, Clock, CheckCircle2, FileText, TrendingUp, AlertTriangle, Activity, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom';

const PsikologDashboard = () => {
  const [pendingEntries, setPendingEntries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [pendingRes, bookingsRes] = await Promise.all([
        api.get('/kb/pending').catch(() => ({ data: [] })),
        api.get('/psikolog/bookings').catch(() => ({ data: [] }))
      ]);
      setPendingEntries(pendingRes.data || []);
      setBookings(bookingsRes.data || []);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { label: 'Active Clients', value: bookings.filter(b => b.status === 'confirmed').length.toString(), icon: User, color: 'text-brand-blue', bg: 'bg-brand-soft-blue', link: '/psikolog/schedule' },
    { label: 'Needs Confirmation', value: bookings.filter(b => b.status === 'paid').length.toString(), icon: CheckCircle2, color: 'text-brand-green', bg: 'bg-brand-soft-green', link: '/psikolog/schedule' },
    { label: 'Pending Payment', value: bookings.filter(b => b.status === 'pending_payment').length.toString(), icon: Clock, color: 'text-brand-orange', bg: 'bg-brand-soft-orange', link: '/psikolog/schedule' },
    { label: 'Article Reviews', value: pendingEntries.length.toString(), icon: FileText, color: 'text-brand-purple', bg: 'bg-brand-soft-purple', link: '/psikolog/articles' },
  ];

  const now = new Date();
  const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  
  const alerts = [
    ...bookings.filter(b => {
      if (b.status !== 'confirmed') return false;
      const bookingDateStr = b.booking_date?.toString().split('T')[0];
      return bookingDateStr === today;
    }).map(b => ({
      type: 'today-session',
      title: `Today's Session: ${b.user?.full_name || 'User'}`,
      description: `Confirmed session scheduled for today at ${b.start_time}. Click to start session.`,
      link: `/psikolog/session/${b.id}`,
      actionText: 'Start Session'
    })),
    ...bookings.filter(b => b.status === 'paid').map(b => ({
      type: 'confirmation',
      title: `Confirm Session: ${b.user?.full_name || 'User'}`,
      description: `Payment verified. Scheduled for ${new Date(b.booking_date).toLocaleDateString('id-ID')} at ${b.start_time}.`,
      link: '/psikolog/schedule'
    })),
    ...bookings.filter(b => b.status === 'pending_payment').map(b => ({
      type: 'pending-payment',
      title: `Potential Booking: ${b.user?.full_name || 'User'}`,
      description: `Waiting for payment for session on ${new Date(b.booking_date).toLocaleDateString('id-ID')}.`,
      link: '/psikolog/schedule'
    })),
    ...pendingEntries.map(e => ({
      type: 'validation',
      title: 'Article Review Needed',
      description: 'A new article draft is waiting for clinical validation.',
      link: '/psikolog/articles'
    }))
  ].slice(0, 4);

  return (
    <div className="min-h-screen bg-brand-cream/20 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-8 space-y-12 max-w-7xl mx-auto w-full flex flex-col">
          {/* Header Section */}
          <section className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl group border-4 border-white/10">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-4 bg-brand-blue/20 px-4 py-1.5 rounded-xl border border-white/10 backdrop-blur-md shadow-lg">
                  <Activity size={18} className="text-brand-soft-blue" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-soft-blue italic">Practitioner Command Center</span>
                </div>
                <h1 className="text-5xl font-black tracking-tighter uppercase leading-none italic">Support <span className="text-brand-blue">Dashboard</span></h1>
                <p className="text-slate-300 text-lg font-bold italic opacity-100 tracking-tight max-w-xl leading-relaxed">Professional overview of support activities, consultation schedules, and knowledge base validation.</p>
              </div>
              <div className="flex items-center gap-6 bg-white/10 backdrop-blur-md border-2 border-white/20 px-10 py-5 rounded-[2.5rem] self-start md:self-center group-hover:bg-white/20 transition-all shadow-2xl">
                <div className="w-4 h-4 bg-brand-green rounded-full animate-pulse shadow-[0_0_20px_rgba(34,197,94,0.8)]"></div>
                <span className="text-sm font-black uppercase tracking-[0.3em] text-white italic">Practitioner Online</span>
              </div>
            </div>
            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-brand-blue/10 rounded-full -mr-32 -mt-32 blur-[100px] group-hover:scale-110 transition-transform duration-1000"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-green/20 rounded-full -ml-32 -mb-32 blur-[80px]"></div>
          </section>

          {/* Stats Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Link 
                  key={idx} 
                  to={stat.link}
                  className="bg-white p-12 rounded-[3.5rem] border-2 border-slate-100 shadow-xl hover:shadow-brand-blue/10 hover:-translate-y-3 transition-all duration-500 group overflow-hidden relative"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/[0.03] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
                  <div className="flex items-center justify-between mb-10 relative z-10">
                    <div className={`p-6 rounded-[2.2rem] ${stat.bg} ${stat.color} border-4 border-white shadow-xl transition-all group-hover:rotate-[15deg] group-hover:scale-110`}>
                      <Icon size={32} strokeWidth={2.5} />
                    </div>
                    <ArrowRight size={24} className="text-slate-100 group-hover:translate-x-2 group-hover:text-brand-blue transition-all" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-slate-400 font-black text-[11px] uppercase tracking-[0.4em] italic leading-none opacity-60">{stat.label}</p>
                    <p className="text-6xl font-black text-slate-900 mt-6 tracking-tighter italic leading-none group-hover:text-brand-blue transition-colors">{stat.value}</p>
                  </div>
                </Link>
              );
            })}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Priority Alerts */}
            <section className="lg:col-span-2 space-y-12">
              <div className="flex items-center justify-between px-8">
                <div className="space-y-1">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic flex items-center gap-6">
                    <div className="p-4 bg-brand-soft-blue text-brand-blue rounded-[2rem] shadow-xl border-4 border-white">
                      <AlertCircle size={32} className="animate-pulse" strokeWidth={2.5} />
                    </div>
                    <span>Action Priorities</span>
                  </h2>
                  <div className="h-1.5 w-32 bg-brand-blue rounded-full"></div>
                </div>
              </div>

              <div className="bg-white rounded-[4rem] border-2 border-slate-100 shadow-2xl p-10 min-h-[500px] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/[0.02] rounded-full -mr-32 -mt-32"></div>
                {alerts.length === 0 ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-10 p-16">
                    <div className="bg-brand-soft-green/40 w-40 h-40 rounded-[4rem] flex items-center justify-center text-brand-green shadow-2xl border-4 border-white transition-all hover:scale-110 duration-500">
                      <CheckCircle2 size={72} strokeWidth={1.5} />
                    </div>
                    <div className="space-y-4">
                      <p className="text-xl text-slate-900 font-black uppercase tracking-[0.3em] italic leading-none">All tasks resolved</p>
                      <p className="text-xs text-slate-400 font-black uppercase tracking-widest italic opacity-60">No immediate practitioner actions required</p>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y-2 divide-slate-50 relative z-10">
                    {alerts.map((alert, idx) => (
                      <div key={idx} className="p-12 flex flex-col md:flex-row md:items-center justify-between hover:bg-brand-cream/10 transition-all group gap-8">
                        <div className="space-y-4 max-w-xl">
                          <p className="text-2xl font-black text-slate-900 uppercase tracking-tight group-hover:text-brand-blue transition-colors leading-none italic">{alert.title}</p>
                          <p className="text-base text-slate-500 font-bold leading-relaxed italic opacity-80">{alert.description}</p>
                        </div>
                        <Link 
                          to={alert.link}
                          className="px-10 py-5 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.3em] rounded-[2rem] hover:bg-brand-blue transition-all shadow-2xl active:scale-95 border-2 border-white/10 italic shrink-0 text-center"
                        >
                          {alert.actionText || 'Review Now'}
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Recent Activity Feed */}
            <section className="space-y-12">
              <div className="px-8">
                <div className="space-y-1">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic flex items-center gap-6">
                    <div className="p-4 bg-brand-soft-blue text-brand-blue rounded-[2rem] shadow-xl border-4 border-white">
                      <Activity size={32} strokeWidth={2.5} />
                    </div>
                    <span>Booking Activity</span>
                  </h2>
                  <div className="h-1.5 w-32 bg-brand-blue rounded-full"></div>
                </div>
              </div>

              <div className="bg-white rounded-[4rem] border-2 border-slate-100 shadow-2xl p-12 min-h-[500px] flex flex-col relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-brand-blue/[0.01] rounded-full -mr-24 -mb-24"></div>
                <div className="space-y-12 flex-1 relative z-10">
                  {bookings.slice(0, 5).map((b, idx) => (
                    <div key={idx} className="flex gap-10 relative group">
                      {idx !== bookings.slice(0, 5).length - 1 && <div className="absolute left-[23px] top-14 bottom-[-40px] w-1 bg-slate-100 group-hover:bg-brand-blue/20 transition-colors rounded-full"></div>}
                      <div className="mt-1 w-12 h-12 rounded-[1.5rem] bg-white border-4 border-brand-soft-blue flex items-center justify-center shrink-0 group-hover:border-brand-blue group-hover:bg-brand-blue transition-all shadow-xl">
                        <div className="w-3 h-3 rounded-full bg-brand-blue group-hover:bg-white transition-colors"></div>
                      </div>
                      <div className="space-y-3 min-w-0">
                        <p className="text-sm font-black text-slate-900 truncate uppercase tracking-tight leading-none group-hover:text-brand-blue transition-colors italic">New Booking: {b.user?.full_name}</p>
                        <div className="flex items-center gap-4">
                          <p className="text-[10px] text-brand-blue font-black uppercase tracking-[0.3em] opacity-40 italic">
                            {new Date(b.booking_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                          </p>
                          <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">{b.status}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {bookings.length === 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-10">
                      <div className="w-32 h-32 bg-slate-50 rounded-[3rem] flex items-center justify-center border-2 border-slate-100 shadow-inner group hover:scale-110 transition-transform duration-500">
                        <Activity size={56} className="text-slate-200 group-hover:text-brand-blue/30 transition-colors" />
                      </div>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] italic leading-relaxed px-8 opacity-60">No recent activity found.</p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PsikologDashboard;