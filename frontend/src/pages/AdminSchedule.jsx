import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Calendar, Plus, Trash2, Pencil, Clock, AlertCircle, X, Coffee } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-hot-toast';

const AdminSchedule = () => {
  const [psychologists, setPsychologists] = useState([]);
  const [selectedPsychologist, setSelectedPsychologist] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({ 
    specific_date: '',
    day_of_week: 'Senin', 
    start_time: '09:00', 
    end_time: '17:00',
    is_active: true,
    break_times: [] // Array of { break_start, break_end }
  });
  const [services, setServices] = useState([]);
  const [editingScheduleId, setEditingScheduleId] = useState(null);
  
  const dayNames = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  useEffect(() => {
    const initData = async () => {
      setLoading(true);
      setError(null);
      try {
        await Promise.all([
          fetchPsychologists(),
          fetchServices()
        ]);
      } catch (err) {
        console.error('Init error:', err);
        setError('Gagal memuat data awal');
      } finally {
        setLoading(false);
      }
    };
    initData();
  }, []);

  useEffect(() => {
    if (selectedPsychologist) {
      fetchSchedules(selectedPsychologist.id);
    }
  }, [selectedPsychologist]);

  const fetchPsychologists = async () => {
    const { data } = await api.get('/auth/users');
    const psychologists = data.filter(u => u.role === 'psikolog');
    setPsychologists(psychologists);
    if (psychologists.length > 0 && !selectedPsychologist) {
      setSelectedPsychologist(psychologists[0]);
    }
    return psychologists;
  };

  const fetchServices = async () => {
    const { data } = await api.get('/admin/services');
    setServices(Array.isArray(data) ? data : []);
    return data;
  };

  const fetchSchedules = async (psychologistId) => {
    try {
      const { data } = await api.get(`/admin/psychologists/${psychologistId}/schedules`);
      setSchedules(Array.isArray(data) ? data : []);
      return data;
    } catch (err) {
      console.error('Fetch schedules error:', err);
      setSchedules([]);
    }
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    
    if (!scheduleForm.start_time || !scheduleForm.end_time) return toast.error('Waktu harus diisi');
    if (scheduleForm.start_time >= scheduleForm.end_time) return toast.error('Waktu mulai harus lebih awal dari waktu selesai');
    
    try {
      const payload = {
        ...scheduleForm,
        specific_date: scheduleForm.specific_date || null
      };
      
      if (editingScheduleId) {
        await api.put(`/admin/schedules/${editingScheduleId}`, payload);
        toast.success('Jadwal diperbarui');
      } else {
        await api.post(`/admin/psychologists/${selectedPsychologist.id}/schedules`, payload);
        toast.success('Jadwal ditambahkan');
      }
      setShowScheduleModal(false);
      resetForm();
      fetchSchedules(selectedPsychologist.id);
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menyimpan jadwal');
    }
  };

  const resetForm = () => {
    setScheduleForm({ 
      specific_date: '', 
      day_of_week: 'Senin', 
      start_time: '09:00', 
      end_time: '17:00', 
      is_active: true,
      break_times: []
    });
    setEditingScheduleId(null);
  };

  const deleteSchedule = async (id) => {
    if (!window.confirm('Yakin ingin menghapus jadwal ini?')) return;
    try {
      await api.delete(`/admin/schedules/${id}`);
      toast.success('Jadwal dihapus');
      fetchSchedules(selectedPsychologist.id);
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menghapus jadwal');
    }
  };

  const openEditModal = (schedule) => {
    setEditingScheduleId(schedule.id);
    setScheduleForm({
      specific_date: schedule.specific_date || '',
      day_of_week: schedule.day_of_week,
      start_time: schedule.start_time,
      end_time: schedule.end_time,
      is_active: schedule.is_active,
      break_times: schedule.break_times || []
    });
    setShowScheduleModal(true);
  };

  const addBreakTime = () => {
    setScheduleForm({
      ...scheduleForm,
      break_times: [...scheduleForm.break_times, { break_start: '12:00', break_end: '13:00' }]
    });
  };

  const removeBreakTime = (index) => {
    const newBreaks = [...scheduleForm.break_times];
    newBreaks.splice(index, 1);
    setScheduleForm({ ...scheduleForm, break_times: newBreaks });
  };

  const updateBreakTime = (index, field, value) => {
    const newBreaks = [...scheduleForm.break_times];
    newBreaks[index][field] = value;
    setScheduleForm({ ...scheduleForm, break_times: newBreaks });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
        <Navbar />
        <div className="flex flex-1 items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div>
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
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900 p-10 rounded-[3rem] border-4 border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-brand-blue/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="space-y-2 relative z-10">
              <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic leading-none">Manajemen Jadwal</h1>
              <p className="text-brand-soft-blue text-sm font-bold uppercase tracking-widest italic opacity-90">Precision Clinical Scheduling Engine</p>
            </div>
            {selectedPsychologist && (
              <button 
                onClick={() => { resetForm(); setShowScheduleModal(true); }}
                className="bg-brand-blue text-white px-10 py-5 rounded-2xl transition-all font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 text-xs shadow-2xl shadow-brand-blue/30 hover:bg-white hover:text-brand-blue hover:-translate-y-1 active:scale-95 italic border-2 border-white/20 relative z-10"
              >
                <Plus size={20} strokeWidth={3} />
                Tambah Jadwal
              </button>
            )}
          </div>

          {/* Psychologist Selector */}
          <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl p-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/[0.01] rounded-full -mr-16 -mt-16"></div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] block mb-6 italic">Select Practitioner</label>
            <div className="flex flex-wrap gap-4 relative z-10">
              {psychologists.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPsychologist(p)}
                  className={`px-8 py-4 rounded-2xl border-2 transition-all text-xs font-black uppercase tracking-widest italic ${
                    selectedPsychologist?.id === p.id
                      ? 'bg-brand-blue border-brand-blue text-white shadow-xl shadow-brand-blue/30 scale-105'
                      : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-brand-blue/30 hover:bg-white'
                  }`}
                >
                  {p.full_name}
                </button>
              ))}
              {psychologists.length === 0 && <p className="text-slate-500 italic text-sm font-bold">No practitioners available.</p>}
            </div>
          </div>

          {/* Schedule Grid */}
          {selectedPsychologist && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dayNames.map(day => {
                const daySchedules = schedules.filter(s => s.day_of_week === day);
                return (
                  <div key={day} className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl flex flex-col overflow-hidden group hover:border-brand-blue/20 transition-all">
                    <div className="px-8 py-6 border-b-2 border-slate-50 bg-slate-50/30 flex justify-between items-center group-hover:bg-brand-soft-blue/10 transition-colors">
                      <h3 className="font-black text-slate-900 uppercase italic tracking-tight">{day}</h3>
                      <span className="text-[10px] font-black text-brand-blue uppercase bg-brand-soft-blue px-3 py-1 rounded-lg border border-brand-blue/10 italic">
                        {daySchedules.length} Sessions
                      </span>
                    </div>
                    <div className="p-8 flex-1 space-y-6">
                      {daySchedules.length > 0 ? (
                        daySchedules.map(s => (
                          <div key={s.id} className="group/item p-6 bg-slate-50/50 rounded-2xl border-2 border-slate-100 hover:border-brand-blue hover:bg-white hover:shadow-lg transition-all relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-brand-blue/[0.02] rounded-full -mr-8 -mt-8"></div>
                            <div className="flex justify-between items-start mb-4 relative z-10">
                              <div className="flex items-center gap-3 text-slate-900 font-black text-sm italic">
                                <div className="p-2 bg-brand-soft-blue/30 rounded-lg text-brand-blue">
                                  <Clock size={16} strokeWidth={2.5} />
                                </div>
                                {s.start_time} - {s.end_time}
                              </div>
                              <div className="flex gap-2 opacity-0 group-hover/item:opacity-100 transition-all scale-90 group-hover/item:scale-100">
                                <button onClick={() => openEditModal(s)} className="p-2 bg-white text-slate-400 hover:text-brand-blue rounded-xl transition-all shadow-md border border-slate-100">
                                  <Pencil size={14} strokeWidth={2.5} />
                                </button>
                                <button onClick={() => deleteSchedule(s.id)} className="p-2 bg-white text-slate-400 hover:text-brand-red rounded-xl transition-all shadow-md border border-slate-100">
                                  <Trash2 size={14} strokeWidth={2.5} />
                                </button>
                              </div>
                            </div>
                            <div className="space-y-3 relative z-10">
                              <div className="flex flex-wrap gap-2 pt-2">
                                <span className={`text-[9px] font-black px-2.5 py-1 rounded-lg border uppercase tracking-widest ${s.is_active ? 'text-brand-blue bg-brand-soft-blue/30 border-brand-blue/10' : 'text-slate-400 bg-slate-50 border-slate-200'}`}>
                                  {s.is_active ? 'Aktif' : 'Non-aktif'}
                                </span>
                                {s.break_times?.length > 0 && (
                                  <span className="text-[9px] font-black text-brand-orange bg-brand-soft-orange/30 px-2.5 py-1 rounded-lg border border-brand-orange/10 flex items-center gap-1 uppercase tracking-widest">
                                    <Coffee size={10} /> {s.break_times.length} Break
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="h-32 flex flex-col items-center justify-center text-slate-300 gap-3 border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/30">
                          <Calendar size={24} strokeWidth={1.5} />
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] italic">No Scheduled Practice</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <h3 className="text-lg font-bold text-slate-900">
                {editingScheduleId ? 'Edit Jadwal Praktik' : 'Tambah Jadwal Praktik'}
              </h3>
              <button onClick={() => setShowScheduleModal(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="p-6 space-y-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 ml-0.5">Hari Praktik</label>
                    <select 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none font-medium text-sm transition-all appearance-none"
                      value={scheduleForm.day_of_week}
                      onChange={(e) => setScheduleForm({...scheduleForm, day_of_week: e.target.value})}
                    >
                      {dayNames.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 ml-0.5">Mulai</label>
                      <input 
                        type="time"
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none font-medium text-sm transition-all"
                        value={scheduleForm.start_time}
                        onChange={(e) => setScheduleForm({...scheduleForm, start_time: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 ml-0.5">Selesai</label>
                      <input 
                        type="time"
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none font-medium text-sm transition-all"
                        value={scheduleForm.end_time}
                        onChange={(e) => setScheduleForm({...scheduleForm, end_time: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Configurations */}
                <div className="space-y-4">
                  {/* Break Times */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wider">Break Time (Ishoma)</label>
                      <button 
                        type="button" 
                        onClick={addBreakTime}
                        className="text-brand-blue hover:text-brand-blue/80 text-[10px] font-bold flex items-center gap-1 bg-brand-blue/5 px-2 py-1 rounded-lg transition-all"
                      >
                        <Plus size={12} /> Tambah Break
                      </button>
                    </div>
                    
                    <div className="space-y-2">
                      {scheduleForm.break_times.map((bt, index) => (
                        <div key={index} className="flex items-center gap-2 animate-in slide-in-from-right-2 duration-200">
                          <input 
                            type="time"
                            className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium outline-none focus:border-brand-blue"
                            value={bt.break_start}
                            onChange={(e) => updateBreakTime(index, 'break_start', e.target.value)}
                          />
                          <span className="text-slate-400 text-[10px]">sampai</span>
                          <input 
                            type="time"
                            className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-brand-blue"
                            value={bt.break_end}
                            onChange={(e) => updateBreakTime(index, 'break_end', e.target.value)}
                          />
                          <button 
                            type="button" 
                            onClick={() => removeBreakTime(index)}
                            className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                      {scheduleForm.break_times.length === 0 && (
                        <p className="text-[10px] text-slate-400 italic text-center py-2 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                          Belum ada waktu break yang ditambahkan
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                    <input 
                      type="checkbox" 
                      id="is_active"
                      checked={scheduleForm.is_active}
                      onChange={(e) => setScheduleForm({...scheduleForm, is_active: e.target.checked})}
                      className="w-4 h-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                    />
                    <label htmlFor="is_active" className="text-xs font-semibold text-slate-700">Jadwal Aktif</label>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-semibold text-sm transition-all"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-brand-blue hover:bg-brand-blue/90 text-white py-3 rounded-xl font-semibold text-sm shadow-md shadow-brand-blue/20 transition-all active:scale-95"
                >
                  {editingScheduleId ? 'Simpan Perubahan' : 'Tambah Jadwal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSchedule;
