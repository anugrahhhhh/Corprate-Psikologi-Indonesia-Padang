import { useState, useEffect } from 'react';
import api from '../api/axios';
import { UserPlus, Trash2, User as UserIcon, Pencil, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [formData, setFormData] = useState({ username: '', full_name: '', email: '', password: '', role: 'user' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/auth/users');
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus user ini? Semua data terkait akan dihapus.')) return;
    try {
      const response = await api.delete(`/auth/users/${userId}`);
      alert(response.data?.msg || 'User berhasil dihapus');
      await fetchUsers();
    } catch (err) {
      console.error('Delete user error:', err);
      alert(err.response?.data?.msg || err.message || 'Gagal menghapus user');
    }
  };

  const handleEditClick = (user) => {
    setIsEditMode(true);
    setEditingUserId(user.id);
    setFormData({
      username: user.username || '',
      full_name: user.full_name || '',
      email: user.email || '',
      password: '',
      role: user.role || 'user'
    });
    setShowModal(true);
  };

  const handleOpenAddModal = () => {
    setIsEditMode(false);
    setEditingUserId(null);
    setFormData({ username: '', full_name: '', email: '', password: '', role: 'user' });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        const dataToUpdate = { ...formData };
        if (!dataToUpdate.password) delete dataToUpdate.password;
        await api.put(`/auth/users/${editingUserId}`, dataToUpdate);
      } else {
        await api.post('/auth/users', formData);
      }
      setShowModal(false);
      setFormData({ username: '', full_name: '', email: '', password: '', role: 'user' });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.msg || `Gagal ${isEditMode ? 'memperbarui' : 'menambah'} user`);
    }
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
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 space-y-10 max-w-7xl mx-auto w-full">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">User Management</h1>
              <p className="text-slate-500 text-sm font-bold mt-1">Kelola akses dan otoritas seluruh pengguna sistem</p>
            </div>
            <button 
              onClick={handleOpenAddModal}
              className="bg-brand-blue hover:bg-slate-900 text-white px-8 py-3.5 rounded-2xl transition-all font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl text-[10px] active:scale-95"
            >
              <UserPlus size={20} />
              Add New User
            </button>
          </div>

          {/* Users Table Card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden relative">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50/80 backdrop-blur-sm text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-5">Identity Profile</th>
                    <th className="px-8 py-5 text-center">Authority Role</th>
                    <th className="px-8 py-5">Registration Date</th>
                    <th className="px-8 py-5 text-right">Actions Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-brand-cream/10 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-brand-soft-blue text-brand-blue rounded-2xl flex items-center justify-center border border-brand-blue/5 shadow-sm font-black text-lg group-hover:bg-brand-blue group-hover:text-white transition-all overflow-hidden">
                            {user.profile_picture ? (
                              <img 
                                src={`http://localhost:5000/uploads/${user.profile_picture}`} 
                                alt={user.username}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              user.username?.charAt(0).toUpperCase()
                            )}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-black text-slate-900 uppercase tracking-tight text-sm">{user.username}</span>
                            <span className="text-[10px] text-slate-500 font-bold lowercase tracking-wider">{user.full_name}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className={`inline-flex items-center px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.1em] border shadow-sm ${
                          user.role === 'admin' 
                            ? 'bg-brand-soft-red text-brand-red border-brand-red/20' 
                            : user.role === 'psikolog'
                            ? 'bg-brand-soft-blue text-brand-blue border-brand-blue/20'
                            : 'bg-brand-cream text-slate-700 border-brand-soft-cream/50'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                           <span className="text-xs font-black text-slate-700">
                             {new Date(user.created_at).toLocaleDateString('id-ID', { dateStyle: 'medium' })}
                           </span>
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Verified Account</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEditClick(user)}
                            className="p-2.5 text-brand-blue bg-brand-soft-blue/30 hover:bg-brand-blue hover:text-white rounded-xl transition-all shadow-sm"
                            title="Edit User"
                          >
                            <Pencil size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(user.id)}
                            className="p-2.5 text-brand-red bg-brand-soft-red/30 hover:bg-brand-red hover:text-white rounded-xl transition-all shadow-sm"
                            title="Hapus User"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && !loading && (
                    <tr>
                      <td colSpan="4" className="px-8 py-24 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                          <UserIcon size={24} className="text-slate-200" />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No users found in database</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Tambah/Edit User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-brand-blue/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300 p-10 relative">
            <button 
              onClick={() => setShowModal(false)} 
              className="absolute top-8 right-8 text-slate-400 hover:text-slate-800 transition-colors p-2"
            >
              <X size={24} />
            </button>
            
            <div className="mb-10">
              <h3 className="text-2xl font-black text-brand-blue uppercase tracking-tight">
                {isEditMode ? 'Edit User Profile' : 'Register New User'}
              </h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">Manage clinical system access rights</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Username *</label>
                  <input 
                    className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800 transition-all"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="e.g. fatih"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Access Role *</label>
                  <select 
                    className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800 transition-all appearance-none cursor-pointer"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="user">USER (CLIENT)</option>
                    <option value="psikolog">PSIKOLOG (CLINICAL)</option>
                    <option value="admin">ADMIN (SYSTEM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Full Identity Name *</label>
                <input 
                  className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800 transition-all"
                  value={formData.full_name}
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                  placeholder="Nama Lengkap Sesuai Identitas"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Official Email Address *</label>
                <input 
                  type="email"
                  className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800 transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="email@psikologi.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">
                  Security Password {isEditMode && <span className="text-slate-400 font-normal opacity-60">(Optional)</span>}
                </label>
                <input 
                  type="password"
                  className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800 transition-all"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="••••••••"
                  required={!isEditMode}
                />
              </div>

              <div className="flex gap-4 pt-6">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-500 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-brand-blue hover:bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl transition-all active:scale-95"
                >
                  {isEditMode ? 'Save Changes' : 'Register User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
