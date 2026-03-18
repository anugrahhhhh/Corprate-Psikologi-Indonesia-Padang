import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Trash2, Edit2, CheckCircle, Clock, FileText, X, Upload, Send, Globe, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';
import { toast } from 'react-hot-toast';

const AdminArticles = () => {
  const { theme } = useAuthStore();
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author_name: '',
    source_url: '',
    reference: ''
  });

  const fetchArticles = async () => {
    try {
      const { data } = await api.get('/admin/articles');
      setArticles(data);
    } catch (err) {
      console.error(err);
      toast.error('Gagal memuat artikel');
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleReset = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      author_name: '',
      source_url: '',
      reference: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const article = articles.find(a => a.id === editingId);
    
    if (article && article.status === 'published') {
      if (!window.confirm('Mengedit artikel yang sudah dipublikasi akan membatalkan status publikasi dan memerlukan validasi ulang. Lanjutkan?')) return;
    }

    try {
      if (editingId) {
        await api.put(`/admin/articles/${editingId}`, formData);
        toast.success('Artikel berhasil diperbarui!');
      } else {
        await api.post('/admin/articles', formData);
        toast.success('Artikel draft berhasil dibuat!');
      }
      handleReset();
      fetchArticles();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menyimpan artikel');
    }
  };

  const handleEdit = (article) => {
    if (article.status === 'pending_review') {
      toast.error('Artikel sedang dalam review dan tidak dapat diedit');
      return;
    }
    
    setFormData({
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      author_name: article.author_name,
      source_url: article.source_url || '',
      reference: article.reference || ''
    });
    setEditingId(article.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus artikel ini?')) return;
    try {
      await api.delete(`/admin/articles/${id}`);
      toast.success('Artikel berhasil dihapus');
      fetchArticles();
    } catch {
      toast.error('Gagal menghapus artikel');
    }
  };

  const handleSubmitForReview = async (id) => {
    try {
      await api.post(`/admin/articles/${id}/submit`);
      toast.success('Artikel dikirim untuk review!');
      fetchArticles();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal mengirim review');
    }
  };

  const handlePublish = async (id) => {
    try {
      await api.post(`/admin/articles/${id}/publish`);
      toast.success('Artikel berhasil dipublikasi!');
      fetchArticles();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal mempublikasi');
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formDataUpload = new FormData();
    formDataUpload.append('file', file);

    setUploading(true);
    toast.loading('Mengekstrak teks dari file...', { id: 'uploading' });

    try {
      const { data } = await api.post('/admin/articles/upload', formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setFormData(prev => ({
        ...prev,
        title: data.title,
        content: data.content,
        excerpt: data.excerpt
      }));
      
      toast.success('Teks berhasil diekstrak!', { id: 'uploading' });
      if (!showForm) setShowForm(true);
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal mengunggah file', { id: 'uploading' });
    } finally {
      setUploading(false);
    }
  };

  const StatusBadge = ({ status }) => {
    const configs = {
      draft: { label: 'Draft', color: 'bg-slate-500', icon: <Clock size={12} /> },
      pending_review: { label: 'Review', color: 'bg-yellow-500', icon: <AlertCircle size={12} /> },
      approved: { label: 'Disetujui', color: 'bg-green-500', icon: <CheckCircle size={12} /> },
      published: { label: 'Live', color: 'bg-blue-600', icon: <Globe size={12} /> },
      rejected: { label: 'Ditolak', color: 'bg-red-500', icon: <X size={12} /> },
      needs_revision: { label: 'Revisi', color: 'bg-orange-500', icon: <Edit2 size={12} /> }
    };
    
    const config = configs[status] || configs.draft;
    
    return (
      <span className={`text-[9px] px-4 py-1.5 rounded-xl font-black flex items-center gap-2 uppercase tracking-widest border-2 w-fit italic ${config.color} text-white border-white/20`}>
        {config.icon}
        {config.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-brand-cream/20 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-8 space-y-12 max-w-7xl mx-auto flex flex-col w-full">
          <section className="bg-slate-900 rounded-[3rem] p-16 text-white relative overflow-hidden shadow-2xl group border-4 border-white/10 italic">
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-4 bg-brand-blue/20 px-4 py-1.5 rounded-xl border border-white/10 backdrop-blur-md shadow-lg">
                <FileText size={18} className="text-brand-soft-blue" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-soft-blue italic">Editorial Workflow Matrix</span>
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl font-black tracking-tighter uppercase leading-none italic">
                  <span className="text-brand-blue">Editorial Board</span>
                </h1>
                <p className="text-slate-300 text-lg font-bold italic opacity-100 tracking-tight max-w-xl leading-relaxed">Manajemen alur publikasi dengan sistem validasi otomatis dan re-validasi cerdas.</p>
              </div>
            </div>
          </section>

          <section className="space-y-10">
            <div className="flex items-center justify-between bg-white p-6 rounded-[2.5rem] border-2 border-slate-100 shadow-xl italic">
              <h2 className="text-2xl font-black text-slate-900 flex items-center gap-5 px-4 uppercase tracking-tighter">
                <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg border-2 border-white transition-all hover:scale-110 hover:rotate-6">
                  <FileText size={28} strokeWidth={2.5} />
                </div>
                Draft & Workflow
              </h2>
              <div className="flex gap-4">
                <input type="file" id="article-upload" className="hidden" accept=".pdf,.docx" onChange={handleFileUpload} disabled={uploading} />
                <label htmlFor="article-upload" className="cursor-pointer bg-brand-cream/50 text-brand-blue border-brand-blue/10 hover:bg-white hover:border-brand-blue hover:shadow-xl px-8 py-4 rounded-2xl transition-all duration-300 font-black flex items-center gap-3 border-2 uppercase tracking-widest text-[10px] active:scale-95 italic">
                  <Upload size={18} strokeWidth={3} />
                  Upload
                </label>
                <button onClick={() => setShowForm(!showForm)} className="bg-brand-blue shadow-brand-blue/30 hover:bg-slate-900 text-white px-8 py-4 rounded-2xl transition-all duration-300 font-black flex items-center gap-3 shadow-xl uppercase tracking-widest text-[10px] active:scale-95 group italic">
                  {showForm ? <X size={20} strokeWidth={3} /> : <Plus size={20} strokeWidth={3} />}
                  {showForm ? 'Tutup' : 'Buat Artikel'}
                </button>
              </div>
            </div>

            {showForm && (
              <div className="bg-white p-12 rounded-[3.5rem] border-2 border-slate-100 shadow-2xl space-y-10 animate-in slide-in-from-top-4 duration-700 italic">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-brand-blue/10 rounded-xl flex items-center justify-center">
                      <Edit2 size={20} className="text-brand-blue" />
                   </div>
                   <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight italic">
                     {editingId ? 'Edit Content' : 'Drafting Mode'}
                   </h3>
                </div>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Judul Artikel</label>
                    <input className="w-full px-8 py-5 bg-brand-cream/20 border-2 border-brand-cream text-slate-900 rounded-[2rem] focus:ring-4 focus:ring-brand-blue/10 focus:bg-white focus:border-brand-blue transition-all outline-none font-bold" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Ringkasan (Excerpt)</label>
                    <textarea className="w-full px-8 py-5 bg-brand-cream/20 border-2 border-brand-cream text-slate-900 rounded-[2rem] h-28 focus:ring-4 focus:ring-brand-blue/10 focus:bg-white focus:border-brand-blue transition-all outline-none font-bold resize-none" value={formData.excerpt} onChange={(e) => setFormData({...formData, excerpt: e.target.value})} required />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Konten Utama</label>
                    <textarea className="w-full px-8 py-5 bg-brand-cream/20 border-2 border-brand-cream text-slate-900 rounded-[2rem] h-80 focus:ring-4 focus:ring-brand-blue/10 focus:bg-white focus:border-brand-blue transition-all outline-none font-bold resize-none" value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} required />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Referensi / Daftar Pustaka</label>
                    <textarea className="w-full px-8 py-5 bg-brand-cream/20 border-2 border-brand-cream text-slate-900 rounded-[2rem] h-28 focus:ring-4 focus:ring-brand-blue/10 focus:bg-white focus:border-brand-blue transition-all outline-none font-bold resize-none" value={formData.reference} onChange={(e) => setFormData({...formData, reference: e.target.value})} placeholder="Masukkan referensi penulisan..." />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Nama Penulis (Display)</label>
                    <input className="w-full px-8 py-5 bg-brand-cream/20 border-2 border-brand-cream text-slate-900 rounded-[2rem] font-bold" value={formData.author_name} onChange={(e) => setFormData({...formData, author_name: e.target.value})} required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] ml-2">Original Source (Link)</label>
                    <input type="url" className="w-full px-8 py-5 bg-brand-cream/20 border-2 border-brand-cream text-slate-900 rounded-[2rem] font-bold" value={formData.source_url} onChange={(e) => setFormData({...formData, source_url: e.target.value})} />
                  </div>
                  <div className="md:col-span-2 flex gap-6 pt-6">
                    <button type="submit" className="bg-brand-blue text-white px-12 py-5 rounded-[2rem] font-black transition-all shadow-xl uppercase tracking-widest text-[10px] active:scale-95 italic">
                      {editingId ? 'Update & Re-validate' : 'Simpan Draft'}
                    </button>
                    <button type="button" onClick={handleReset} className="px-12 py-5 border-2 border-brand-cream text-slate-600 rounded-[2rem] font-black uppercase tracking-widest text-[10px] italic">Batal</button>
                  </div>
                </form>
              </div>
            )}

            <div className="space-y-16">
              {/* SECTION: WIP & REVIEW */}
              <div className="space-y-6">
                <h3 className="text-xl font-black text-slate-900 px-4 uppercase italic flex items-center gap-3">
                  <Clock size={20} className="text-brand-blue" />
                  Work in Progress ({articles.filter(a => ['draft', 'pending_review', 'needs_revision', 'approved'].includes(a.status)).length})
                </h3>
                <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl overflow-hidden italic">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-brand-cream/30 text-slate-900 font-black uppercase tracking-widest text-[10px]">
                        <th className="px-10 py-6">Artikel</th>
                        <th className="px-10 py-6">Status</th>
                        <th className="px-10 py-6 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {articles.filter(a => ['draft', 'pending_review', 'needs_revision', 'approved', 'rejected'].includes(a.status)).map((article) => (
                        <tr key={article.id} className="hover:bg-brand-cream/10 transition-colors">
                          <td className="px-10 py-6">
                            <div className="font-black text-slate-900">{article.title}</div>
                            <div className="text-[10px] text-brand-blue uppercase font-black mt-1 italic opacity-70">{article.author_name}</div>
                          </td>
                          <td className="px-10 py-6">
                            <StatusBadge status={article.status} />
                          </td>
                          <td className="px-10 py-6 text-right">
                            <div className="flex justify-end gap-3">
                              {['draft', 'needs_revision', 'rejected'].includes(article.status) && (
                                <button onClick={() => handleSubmitForReview(article.id)} className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-xl font-black text-[10px] uppercase tracking-wider flex items-center gap-2 border border-yellow-200 hover:bg-yellow-500 hover:text-white transition-all">
                                  <Send size={14} /> Submit
                                </button>
                              )}
                              {article.status === 'approved' && (
                                <button onClick={() => handlePublish(article.id)} className="px-4 py-2 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-blue-200 hover:scale-105 transition-all">
                                  <Globe size={14} /> Publish
                                </button>
                              )}
                              {article.status !== 'pending_review' && (
                                <button onClick={() => handleEdit(article)} className="p-2 bg-brand-cream/50 text-brand-blue rounded-lg border border-brand-blue/10">
                                  <Edit2 size={16} />
                                </button>
                              )}
                              <button onClick={() => handleDelete(article.id)} className="p-2 bg-red-50 text-red-500 rounded-lg border border-red-100">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECTION: PUBLISHED */}
              <div className="space-y-6">
                <h3 className="text-xl font-black text-slate-900 px-4 uppercase italic flex items-center gap-3">
                  <CheckCircle size={20} className="text-brand-blue" />
                  Live in Public ({articles.filter(a => a.status === 'published').length})
                </h3>
                <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl overflow-hidden italic">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-900 text-white font-black uppercase tracking-widest text-[10px]">
                        <th className="px-10 py-6">Artikel</th>
                        <th className="px-10 py-6">Validator</th>
                        <th className="px-10 py-6">Tanggal</th>
                        <th className="px-10 py-6 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {articles.filter(a => a.status === 'published').map((article) => (
                        <tr key={article.id} className="hover:bg-brand-cream/10 transition-colors">
                          <td className="px-10 py-6">
                            <div className="font-black text-slate-900">{article.title}</div>
                            <div className="text-[10px] text-brand-blue uppercase font-black">{article.author_name}</div>
                          </td>
                          <td className="px-10 py-6">
                            <div className="flex items-center gap-2">
                              <CheckCircle size={14} className="text-green-500" />
                              <span className="text-[10px] font-black text-slate-700">{article.validator_name || 'System Admin'}</span>
                            </div>
                          </td>
                          <td className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase">
                            {new Date(article.updated_at).toLocaleDateString()}
                          </td>
                          <td className="px-10 py-6 text-right">
                            <div className="flex justify-end gap-3">
                              <button onClick={() => handleEdit(article)} className="p-2 bg-slate-100 text-slate-600 rounded-lg border border-slate-200">
                                <Edit2 size={16} />
                              </button>
                              <button onClick={() => handleDelete(article.id)} className="p-2 bg-red-50 text-red-500 rounded-lg border border-red-100">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminArticles;
