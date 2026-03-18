import React, { useState, useEffect } from 'react';
import {
  Plus, Pencil, Trash2, Calendar, Clock, DollarSign, User as UserIcon, X, Coffee, CheckCircle, Search
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const PsikologSchedule = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [services, setServices] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [scheduleForm, setScheduleForm] = useState({
    specific_date: '',
    day_of_week: 'Senin',
    start_time: '09:00',
    end_time: '17:00',
    is_active: true,
    break_times: []
  });

  useEffect(() => {
    if (activeTab === 'services') fetchServices();
    else if (activeTab === 'schedules') fetchSchedules();
    else if (activeTab === 'bookings') fetchBookings();
  }, [activeTab]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/psikolog/services'); // Use psychologist specific endpoint
      setServices(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/psikolog/schedules');
      setSchedules(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/psikolog/bookings');
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBreak = () => {
    setScheduleForm({
      ...scheduleForm,
      break_times: [...scheduleForm.break_times, { start: '12:00', end: '13:00' }]
    });
  };

  const handleRemoveBreak = (index) => {
    const newBreaks = [...scheduleForm.break_times];
    newBreaks.splice(index, 1);
    setScheduleForm({ ...scheduleForm, break_times: newBreaks });
  };

  const handleBreakChange = (index, field, value) => {
    const newBreaks = [...scheduleForm.break_times];
    newBreaks[index][field] = value;
    setScheduleForm({ ...scheduleForm, break_times: newBreaks });
  };

  const handleSaveSchedule = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...scheduleForm
      };
      
      if (editingSchedule) {
        await api.put(`/psikolog/schedules/${editingSchedule.id}`, payload);
        toast.success('Jadwal diperbarui');
      } else {
        await api.post('/psikolog/schedules', payload);
        toast.success('Jadwal dibuat');
      }
      setShowScheduleForm(false);
      fetchSchedules();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menyimpan jadwal');
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (s) => {
    setEditingSchedule(s);
    setScheduleForm({
      specific_date: s.specific_date || '',
      day_of_week: s.day_of_week || 'Senin',
      start_time: s.start_time,
      end_time: s.end_time,
      is_active: s.is_active,
      break_times: s.break_times || []
    });
    setShowScheduleForm(true);
  };

  const handleDeleteSchedule = async (id) => {
    if (!window.confirm('Hapus ketersediaan ini?')) return;
    try {
      setLoading(true);
      await api.delete(`/psikolog/schedules/${id}`);
      toast.success('Jadwal dihapus');
      fetchSchedules();
    } catch (err) {
      toast.error('Gagal menghapus jadwal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Manajemen Waktu & Sesi</h1>
              <p className="text-slate-500 text-sm">Kelola jadwal praktik dan pantau sesi konsultasi Anda</p>
            </div>
            <div className="flex gap-2 bg-white rounded-xl p-1 border border-slate-200 shadow-sm">
              {[
                { id: 'bookings', label: 'Daftar Sesi', icon: Calendar },
                { id: 'schedules', label: 'Atur Waktu', icon: Clock },
                { id: 'services', label: 'Layanan', icon: DollarSign }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg font-semibold text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
                    activeTab === tab.id 
                      ? 'bg-brand-blue text-white shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <tab.icon size={14} /> {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Areas */}
          <div className="animate-in fade-in duration-300">
            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-200">
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pasien / User</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Waktu Sesi</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {bookings.map(b => (
                          <tr key={b.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center border border-slate-200 overflow-hidden">
                                  {b.user?.profile_picture ? (
                                    <img 
                                      src={`http://localhost:5000/uploads/${b.user.profile_picture}`} 
                                      alt={b.user.full_name}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <UserIcon size={18} />
                                  )}
                                </div>
                                <div className="flex flex-col">
                                  <span className="font-semibold text-slate-900">{b.user?.full_name || 'User Node'}</span>
                                  <span className="text-xs text-slate-500">{b.service?.name}</span>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-col text-sm">
                                <span className="font-medium text-slate-900">{new Date(b.booking_date).toLocaleDateString('id-ID', { dateStyle: 'medium' })}</span>
                                <span className="text-xs text-slate-500 flex items-center gap-1"><Clock size={12} /> {b.start_time} - {b.end_time}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                b.status === 'confirmed'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                  : b.status === 'paid'
                                  ? 'bg-brand-soft-blue text-brand-blue border-brand-blue/20'
                                  : b.status === 'pending_payment'
                                  ? 'bg-amber-50 text-amber-700 border-amber-100'
                                  : 'bg-slate-50 text-slate-600 border-slate-200'
                              }`}>
                                {b.status === 'confirmed' ? 'Terkonfirmasi' : 
                                 b.status === 'paid' ? 'Perlu Konfirmasi' : 
                                 b.status === 'pending_payment' ? 'Menunggu Bayar' : b.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                              {b.status === 'paid' && (
                                <button 
                                  onClick={async () => {
                                    if (window.confirm('Setujui jadwal sesi ini?')) {
                                      try {
                                        await api.post(`/psikolog/bookings/${b.id}/confirm`);
                                        toast.success('Sesi dikonfirmasi');
                                        fetchBookings();
                                      } catch (err) {
                                        toast.error('Gagal konfirmasi');
                                      }
                                    }
                                  }}
                                  className="inline-flex items-center px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95"
                                >
                                  Terima
                                </button>
                              )}
                              <a 
                                href={`/psikolog/session/${b.id}`}
                                className="inline-flex items-center px-4 py-1.5 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-lg text-xs font-semibold transition-all shadow-sm active:scale-95"
                              >
                                Detail Sesi
                              </a>
                            </td>
                          </tr>
                        ))}
                        {bookings.length === 0 && !loading && (
                          <tr>
                            <td colSpan="4" className="px-6 py-12 text-center text-slate-400 italic">Belum ada booking masuk.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'schedules' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-slate-900">Jadwal Praktik Mingguan</h2>
                  <button
                    onClick={() => {
                      setEditingSchedule(null);
                      setScheduleForm({ specific_date: '', day_of_week: 'Senin', start_time: '09:00', end_time: '17:00', is_active: true, break_times: [] });
                      setShowScheduleForm(true);
                    }}
                    className="bg-brand-blue hover:bg-brand-blue/90 text-white px-5 py-2 rounded-xl transition-all font-semibold flex items-center gap-2 shadow-sm text-xs active:scale-95"
                  >
                    <Plus size={16} /> Atur Jam Kerja
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {schedules.map(s => (
                    <div key={s.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-brand-blue/30 transition-all group relative">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest">{s.day_of_week || 'Spesifik'}</span>
                          <span className="text-lg font-bold text-slate-900">{s.start_time} - {s.end_time}</span>
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                          <button onClick={() => openEditModal(s)} className="p-2 text-slate-400 hover:text-brand-blue hover:bg-slate-50 rounded-lg transition-all"><Pencil size={16} /></button>
                          <button onClick={() => handleDeleteSchedule(s.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${s.is_active ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
                            {s.is_active ? 'Aktif' : 'Non-aktif'}
                          </span>
                          {s.break_times?.length > 0 && (
                            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 flex items-center gap-1">
                              <Coffee size={10} /> {s.break_times.length} Break
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {schedules.length === 0 && !loading && (
                    <div className="col-span-full py-12 text-center text-slate-400 bg-white rounded-2xl border border-dashed border-slate-200">
                      Belum ada jam kerja yang diatur.
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-lg">Layanan Tersedia</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {services.map(s => (
                    <div key={s.id} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                      <div className="space-y-1">
                        <p className="font-bold text-slate-900">{s.name}</p>
                        <p className="text-sm text-slate-500 max-w-xl">{s.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-brand-blue text-lg">Rp {s.price.toLocaleString('id-ID')}</p>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{s.duration_minutes} Menit</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Schedule Modal */}
      {showScheduleForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">{editingSchedule ? 'Edit Jam Kerja' : 'Atur Jam Kerja Baru'}</h3>
              <button onClick={() => setShowScheduleForm(false)} className="text-slate-400 hover:text-slate-600 p-1"><X size={20} /></button>
            </div>

            <form onSubmit={handleSaveSchedule} className="p-6 space-y-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 ml-0.5">Hari Praktik</label>
                    <select 
                      value={scheduleForm.day_of_week || ''} 
                      onChange={e => setScheduleForm({...scheduleForm, day_of_week: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 outline-none font-medium text-sm appearance-none"
                    >
                      {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 ml-0.5">Mulai</label>
                      <input type="time" value={scheduleForm.start_time} onChange={e => setScheduleForm({...scheduleForm, start_time: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 ml-0.5">Selesai</label>
                      <input type="time" value={scheduleForm.end_time} onChange={e => setScheduleForm({...scheduleForm, end_time: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium" required />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 py-2">
                    <input 
                      type="checkbox" 
                      id="is_active"
                      checked={scheduleForm.is_active}
                      onChange={(e) => setScheduleForm({...scheduleForm, is_active: e.target.checked})}
                      className="w-4 h-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                    />
                    <label htmlFor="is_active" className="text-xs font-semibold text-slate-700">Jadwal Aktif</label>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Jam Istirahat</label>
                      <button type="button" onClick={handleAddBreak} className="text-[10px] font-bold text-brand-blue flex items-center gap-1 bg-brand-blue/5 px-2 py-1 rounded-lg hover:bg-brand-blue/10 transition-all"><Plus size={12}/> Tambah Break</button>
                    </div>
                    <div className="space-y-2">
                      {scheduleForm.break_times.map((bt, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl border border-slate-200 group">
                          <input type="time" value={bt.start || bt.break_start} onChange={e => handleBreakChange(idx, 'start', e.target.value)} className="bg-transparent text-xs font-bold outline-none" />
                          <span className="text-slate-400 text-[10px]">sampai</span>
                          <input type="time" value={bt.end || bt.break_end} onChange={e => handleBreakChange(idx, 'end', e.target.value)} className="bg-transparent text-xs font-bold outline-none" />
                          <button type="button" onClick={() => handleRemoveBreak(idx)} className="ml-auto text-slate-400 hover:text-red-600 p-1"><Trash2 size={12}/></button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowScheduleForm(false)} className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-sm transition-all">Batal</button>
                <button type="submit" className="flex-[2] py-2.5 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-xl font-semibold text-sm shadow-md transition-all">Simpan Pengaturan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PsikologSchedule;
