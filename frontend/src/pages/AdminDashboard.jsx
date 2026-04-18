import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Trash2, CheckCircle, Clock, Users, MessageSquare, CheckSquare, CalendarDays, TrendingUp, Target, ShieldCheck, Settings, LogOut } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';

const AdminDashboard = () => {
  const { theme } = useAuthStore();
  const [kbEntries, setKbEntries] = useState([]);
  const [statsData, setStatsData] = useState({
    total_users: 0,
    chat_sessions: 0,
    active_bookings: 0
  });
  const [newEntry, setNewEntry] = useState({ question_keywords: '', answer_content: '' });
  const [showForm, setShowForm] = useState(false);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/stats');
      setStatsData(data);
    } catch (err) {
      console.error('Gagal mengambil statistik:', err);
    }
  };

  const fetchKB = async () => {
    try {
      const { data } = await api.get('/kb');
      setKbEntries(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchKB();
    fetchStats();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/kb', { ...newEntry, status: 'published' });
      setNewEntry({ question_keywords: '', answer_content: '' });
      setShowForm(false);
      fetchKB();
    } catch {
      alert('Gagal membuat entri');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus konten ini?')) return;
    try {
      await api.delete(`/kb/${id}`);
      fetchKB();
    } catch {
      alert('Gagal menghapus konten');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await api.patch(`/kb/${id}/status`);
      fetchKB();
    } catch {
      alert('Gagal mengubah status');
    }
  };

  const stats = [
    { label: 'Total User', value: (statsData.total_users || 0).toLocaleString(), icon: Users, color: 'text-brand-blue', bg: 'bg-brand-soft-blue' },
    { label: 'Chat Sessions', value: (statsData.chat_sessions || 0).toLocaleString(), icon: MessageSquare, color: 'text-brand-green', bg: 'bg-brand-soft-green' },
    { label: 'Booking Aktif', value: (statsData.active_bookings || 0).toLocaleString(), icon: CalendarDays, color: 'text-brand-green', bg: 'bg-brand-soft-green' },
  ];

  return (
    <div className="min-h-screen bg-brand-cream/20 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-8 space-y-12 max-w-7xl mx-auto w-full flex flex-col">
          {/* Header Section */}
          <section className="bg-slate-900 rounded-[3rem] p-16 text-white relative overflow-hidden shadow-2xl group border-4 border-white/10">
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-4 bg-brand-blue/20 px-4 py-1.5 rounded-xl border border-white/10 backdrop-blur-md">
                <ShieldCheck size={18} className="text-brand-soft-blue" />
                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-soft-blue italic">Secure Admin Node</span>
              </div>
              <h1 className="text-5xl font-black tracking-tighter uppercase leading-none italic">Platform Management <br/><span className="text-brand-blue">Operational Hub</span></h1>
              <p className="text-slate-400 text-lg font-bold italic opacity-90 tracking-tight max-w-2xl leading-relaxed">Enterprise-grade management for system usage, support workflows, and knowledge base synchronization.</p>
            </div>
            <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-brand-blue/10 rounded-full -mr-48 -mt-48 blur-[120px] group-hover:scale-125 transition-transform duration-1000"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green/10 rounded-full -ml-48 -mb-48 blur-[100px]"></div>
          </section>

          {/* Platform Statistics */}
          <section className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="flex items-center justify-between mb-12 px-8">
              <div className="space-y-1">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic flex items-center gap-5">
                  Live Platform Metrics
                </h2>
                <div className="h-1.5 w-32 bg-brand-blue rounded-full"></div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="bg-white p-12 rounded-[3.5rem] border-2 border-slate-100 shadow-xl hover:shadow-brand-blue/10 hover:-translate-y-3 transition-all duration-700 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/[0.03] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
                    <div className="flex items-center justify-between mb-12 relative z-10">
                      <div className={`p-6 rounded-[2.2rem] ${stat.bg} ${stat.color} border-4 border-white shadow-xl transition-all group-hover:rotate-[15deg] group-hover:scale-110`}>
                        <Icon size={32} strokeWidth={2.5} />
                      </div>
                    </div>
                    <div className="relative z-10">
                      <p className="text-slate-400 font-black text-[11px] uppercase tracking-[0.4em] italic leading-none opacity-60">{stat.label}</p>
                      <p className="text-6xl font-black text-slate-900 mt-6 tracking-tighter italic leading-none group-hover:text-brand-blue transition-colors">{stat.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Operation Hub */}
          <section className="bg-white rounded-[4rem] border-2 border-slate-100 shadow-2xl overflow-hidden mb-12">
            <div className="p-14 border-b-2 border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-10 bg-slate-50/20 backdrop-blur-sm">
              <div className="space-y-3">
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic flex items-center gap-5">
                  <div className="p-3 bg-brand-soft-blue text-brand-blue rounded-2xl shadow-inner border border-brand-blue/10">
                    <ShieldCheck size={32} strokeWidth={2.5} />
                  </div>
                  Knowledge Operation Hub
                </h2>
                <p className="text-base font-bold text-slate-500 italic leading-relaxed pl-1">Mental health keyword mapping & automated AI intelligence layers</p>
              </div>
              <button 
                onClick={() => setShowForm(!showForm)}
                className="bg-brand-blue text-white px-12 py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] hover:bg-slate-900 transition-all flex items-center justify-center gap-4 shadow-2xl hover:-translate-y-2 active:scale-95 italic border-2 border-white/20 shrink-0"
              >
                {showForm ? 'Abort Deployment' : (
                  <>
                    <Plus size={24} strokeWidth={3} />
                    <span>Deploy Content</span>
                  </>
                )}
              </button>
            </div>

            {showForm && (
              <div className="p-8 bg-brand-cream/30 border-b border-slate-100 animate-in slide-in-from-top-2 duration-300">
                <form onSubmit={handleCreate} className="max-w-3xl space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1">Question Keywords</label>
                      <input
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm transition-all"
                        placeholder="e.g. cemas, depresi, stres"
                        value={newEntry.question_keywords}
                        onChange={(e) => setNewEntry({...newEntry, question_keywords: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1">Answer Content</label>
                    <textarea
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm transition-all min-h-[120px]"
                      placeholder="Enter detailed response content..."
                      value={newEntry.answer_content}
                      onChange={(e) => setNewEntry({...newEntry, answer_content: e.target.value})}
                      required
                    />
                  </div>
                  <div className="flex gap-4">
                    <button type="submit" className="bg-brand-blue text-white px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-brand-blue/90 transition-all shadow-md">
                      Publish Content
                    </button>
                    <button type="button" onClick={() => setShowForm(false)} className="bg-white text-slate-600 border border-slate-200 px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-600 text-[10px] font-extrabold uppercase tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-4">Keywords</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Last Modified</th>
                    <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {kbEntries.map((item) => (
                    <tr key={item.id} className="hover:bg-brand-cream/10 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex flex-wrap gap-2">
                          {item.question_keywords.split(',').map((tag, i) => (
                            <span key={i} className="px-2.5 py-1 bg-brand-soft-blue text-brand-blue rounded-lg text-[10px] font-bold border border-brand-blue/10">
                              {tag.trim()}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <button 
                          onClick={() => handleToggleStatus(item.id)}
                          className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter transition-all ${
                            item.status === 'published' 
                              ? 'bg-brand-soft-green text-brand-green' 
                              : 'bg-brand-soft-cream text-slate-700 border border-brand-soft-cream/50'
                          }`}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'published' ? 'bg-brand-green' : 'bg-slate-400'}`}></div>
                          {item.status}
                        </button>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-xs text-slate-500 font-bold">
                          {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-slate-300 hover:text-brand-red hover:bg-brand-soft-red/30 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;