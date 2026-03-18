import { useState, useEffect } from 'react';
import api from '../api/axios';
import { CheckCircle, Clock, FileText, AlertCircle, XCircle, Send, Globe, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';
import { toast } from 'react-hot-toast';

const PsikologArticles = () => {
  const { theme } = useAuthStore();
  const [articles, setArticles] = useState([]);
  const [validatingId, setValidatingId] = useState(null);
  const [validationData, setValidationData] = useState({
    status: 'approved',
    rejection_reason: ''
  });

  const fetchArticles = async () => {
    try {
      const { data } = await api.get('/psikolog/articles');
      setArticles(data);
    } catch (err) {
      console.error(err);
      toast.error('Gagal memuat artikel');
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleValidate = async (id) => {
    if (!validationData.status) {
      toast.error('Pilih status terlebih dahulu');
      return;
    }
    
    if (['rejected', 'needs_revision'].includes(validationData.status) && !validationData.rejection_reason?.trim()) {
      toast.error('Saran perbaikan harus diisi');
      return;
    }
    
    try {
      await api.put(`/psikolog/articles/${id}`, validationData);
      toast.success(`Validasi berhasil disimpan sebagai ${validationData.status}!`);
      setValidatingId(null);
      setValidationData({ status: 'approved', rejection_reason: '' });
      fetchArticles();
    } catch (err) {
      console.error('Validation error:', err);
      toast.error(err.response?.data?.msg || 'Gagal memvalidasi artikel');
    }
  };

  const pendingArticles = articles.filter(a => a.status === 'pending_review');
  const otherArticles = articles.filter(a => a.status !== 'pending_review');

  const StatusBadge = ({ status }) => {
    const configs = {
      draft: { label: 'Draft', color: 'bg-slate-400', icon: <Clock size={12} /> },
      pending_review: { label: 'Reviewing', color: 'bg-yellow-500', icon: <AlertCircle size={12} /> },
      approved: { label: 'Approved', color: 'bg-green-500', icon: <CheckCircle size={12} /> },
      published: { label: 'Published', color: 'bg-blue-600', icon: <Globe size={12} /> },
      rejected: { label: 'Rejected', color: 'bg-red-500', icon: <XCircle size={12} /> },
      needs_revision: { label: 'Needs Revision', color: 'bg-orange-500', icon: <Send size={12} /> }
    };
    
    const config = configs[status] || configs.draft;
    
    return (
      <span className={`text-[9px] px-3 py-1 rounded-lg font-black flex items-center gap-2 uppercase tracking-widest border border-white/20 w-fit ${config.color} text-white`}>
        {config.icon}
        {config.label}
      </span>
    );
  };

  return (
    <div className={`min-h-screen ${theme === 'blue' ? 'bg-primary-100' : 'bg-brand-cream/20'} flex flex-col font-sans antialiased`}>
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-8 space-y-12 max-w-7xl mx-auto flex flex-col w-full">
          <section className="bg-slate-900 rounded-[3rem] p-16 text-white relative overflow-hidden shadow-2xl border-4 border-white/10 italic">
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-4 bg-brand-blue/20 px-4 py-1.5 rounded-xl border border-white/10 backdrop-blur-md">
                <FileText size={18} className="text-brand-soft-blue" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-soft-blue">Psychologist Verification Layer</span>
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl font-black tracking-tighter uppercase leading-none italic">
                  <span className="text-brand-blue">Validasi Artikel</span>
                </h1>
                <p className="text-slate-300 text-lg font-bold italic opacity-90 tracking-tight max-w-xl">Tinjau, validasi, dan setujui konten edukasi untuk memastikan standar klinis Neural Intelligence.</p>
              </div>
            </div>
          </section>

          <section className="space-y-10">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-slate-900 px-4 uppercase italic flex items-center gap-3">
                <AlertCircle size={24} className="text-yellow-500" />
                Menunggu Review ({pendingArticles.length})
              </h2>
              
              {pendingArticles.length === 0 ? (
                <div className="bg-white p-12 rounded-[2.5rem] border-2 border-slate-100 shadow-xl text-center italic">
                  <p className="text-slate-500 font-black">Semua artikel telah diproses. Tidak ada antrian review.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {pendingArticles.map((article) => (
                    <div key={article.id} className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl overflow-hidden italic transition-all hover:border-brand-blue/30">
                      <div className="p-10 space-y-8">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-3xl font-black text-slate-900 mb-2">{article.title}</h3>
                            <div className="flex items-center gap-4 text-sm font-bold text-slate-500 italic">
                              <span>Oleh: <span className="text-brand-blue">{article.author_name}</span></span>
                              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                              <span>{new Date(article.created_at).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <StatusBadge status={article.status} />
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.2em]">Preview Konten</label>
                          <div className="bg-brand-cream/10 p-8 rounded-[2rem] border border-brand-cream max-h-[400px] overflow-y-auto">
                            <div className="prose prose-slate max-w-none">
                              <p className="font-bold text-slate-800 mb-4">{article.excerpt}</p>
                              <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">{article.content}</div>
                              {article.reference && (
                                <div className="mt-8 pt-6 border-t border-brand-cream/50">
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Referensi / Bibliography:</p>
                                  <p className="text-xs text-slate-500 italic">{article.reference}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {validatingId === article.id ? (
                          <div className="bg-slate-50 p-8 rounded-[2rem] border-2 border-brand-blue/10 animate-in fade-in zoom-in duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                              <div className="space-y-3">
                                <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Keputusan Validasi</label>
                                <select 
                                  className="w-full px-6 py-4 bg-white border-2 border-brand-cream rounded-2xl font-black text-sm outline-none focus:border-brand-blue transition-all"
                                  value={validationData.status}
                                  onChange={(e) => setValidationData({...validationData, status: e.target.value})}
                                >
                                  <option value="approved">Setujui (Approve)</option>
                                  <option value="needs_revision">Minta Revisi (Needs Revision)</option>
                                  <option value="rejected">Tolak (Reject)</option>
                                </select>
                              </div>
                            </div>
                            
                            {['needs_revision', 'rejected'].includes(validationData.status) && (
                              <div className="space-y-3 mb-8">
                                <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Saran Perbaikan / Alasan Penolakan</label>
                                <textarea 
                                  className="w-full px-8 py-5 bg-white border-2 border-brand-cream rounded-[2rem] h-32 font-bold outline-none focus:border-brand-blue transition-all resize-none"
                                  placeholder="Berikan detail masukan klinis Anda..."
                                  value={validationData.rejection_reason}
                                  onChange={(e) => setValidationData({...validationData, rejection_reason: e.target.value})}
                                  required
                                />
                              </div>
                            )}

                            <div className="flex justify-end gap-4">
                              <button onClick={() => setValidatingId(null)} className="px-8 py-4 border-2 border-brand-cream text-slate-600 rounded-2xl font-black uppercase tracking-widest text-[10px]">Batal</button>
                              <button onClick={() => handleValidate(article.id)} className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl hover:bg-brand-blue transition-all">Submit Validasi</button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-end pt-4">
                            <button 
                              onClick={() => {
                                setValidatingId(article.id);
                                setValidationData({ status: 'approved', rejection_reason: '' });
                              }}
                              className="bg-brand-blue text-white px-10 py-4 rounded-2xl font-black flex items-center gap-3 uppercase tracking-widest text-[10px] shadow-xl shadow-brand-blue/20 hover:scale-105 active:scale-95 transition-all italic"
                            >
                              <CheckCircle size={18} />
                              Mulai Validasi
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-slate-900 px-4 uppercase italic flex items-center gap-3">
                <FileText size={24} className="text-slate-400" />
                Histori & Status Lain ({otherArticles.length})
              </h2>
              <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl overflow-hidden italic">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-brand-cream/30 text-slate-900 font-black uppercase tracking-widest text-[10px]">
                      <th className="px-10 py-6">Artikel</th>
                      <th className="px-10 py-6">Status</th>
                      <th className="px-10 py-6">Penulis</th>
                      <th className="px-10 py-6 text-right">Update Terakhir</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {otherArticles.map((article) => (
                      <tr key={article.id} className="hover:bg-brand-cream/5 transition-colors opacity-70 hover:opacity-100">
                        <td className="px-10 py-6 font-black text-slate-900">{article.title}</td>
                        <td className="px-10 py-6"><StatusBadge status={article.status} /></td>
                        <td className="px-10 py-6 text-xs font-bold text-slate-600">{article.author_name}</td>
                        <td className="px-10 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-tight">
                          {new Date(article.updated_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default PsikologArticles;
