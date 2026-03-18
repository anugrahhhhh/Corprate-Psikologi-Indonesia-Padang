import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import { LogOut, User as UserIcon, Settings, Home, ShieldCheck, Menu, X, Calendar, MessageCircle, History, BookOpen, BarChart3, Package, Users, Bot } from 'lucide-react';

const Navbar = () => {
  const { user, logout, theme } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const role = user?.role?.toLowerCase();
  
  const getMobileLinks = () => {
    if (role === 'user') {
      return [
        { label: 'Beranda', icon: Home, path: '/dashboard' },
        { label: 'Chat Konsultasi', icon: MessageCircle, path: '/chat' },
        { label: 'Booking Psikolog', icon: Calendar, path: '/booking' },
        { label: 'Riwayat', icon: History, path: '/history' },
        { label: 'Artikel', icon: BookOpen, path: '/articles' },
        { label: 'Profil', icon: Settings, path: '/profile' },
      ];
    }
    if (role === 'admin') {
      return [
        { label: 'Dashboard', icon: BarChart3, path: '/admin/dashboard' },
        { label: 'Jadwal', icon: Calendar, path: '/admin/schedule' },
        { label: 'Booking', icon: Package, path: '/admin/bookings' },
        { label: 'Psikolog', icon: Users, path: '/admin/psychologists' },
        { label: 'Artikel', icon: BookOpen, path: '/admin/articles' },
        { label: 'User DB', icon: Users, path: '/admin/users' },
      ];
    }
    return [
      { label: 'Dashboard', icon: BarChart3, path: '/psikolog/dashboard' },
      { label: 'Jadwal', icon: Calendar, path: '/psikolog/schedule' },
      { label: 'Review Artikel', icon: BookOpen, path: '/psikolog/articles' },
    ];
  };

  const links = getMobileLinks();

  return (
    <nav className="h-20 bg-white border-b-4 border-brand-blue flex items-center justify-between px-6 md:px-12 sticky top-0 z-[100] shadow-2xl transition-all duration-300">
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl overflow-hidden border-2 border-brand-blue shadow-lg group-hover:shadow-brand-blue/40 transition-all group-hover:scale-110">
            <img src="/logo-copin.jpeg" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="text-base md:text-xl font-black text-slate-900 tracking-tighter leading-none uppercase italic group-hover:text-brand-blue transition-colors">
              Copin
            </span>
            <span className="text-[8px] md:text-[10px] font-black text-brand-blue uppercase tracking-[0.3em] mt-1 italic opacity-80">
              Professional
            </span>
          </div>
        </Link>
      </div>
      
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-3 md:gap-4 md:pl-8 md:border-l-2 md:border-slate-200">
          <div className="text-right hidden md:block space-y-1">
            <p className="font-black text-slate-900 text-sm tracking-tight italic leading-none">{user?.full_name || user?.username}</p>
            <p className="text-brand-blue text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-end gap-1.5 italic">
              <ShieldCheck size={11} strokeWidth={3} className="text-brand-blue" /> {user?.role}
            </p>
          </div>
          <Link to="/profile" className="w-10 h-10 md:w-12 md:h-12 bg-brand-blue text-white hover:bg-slate-900 rounded-2xl flex items-center justify-center transition-all border-2 border-white overflow-hidden shadow-xl active:scale-95 group/avatar">
            {user?.profile_picture ? (
              <img 
                src={`http://localhost:5000/uploads/${user.profile_picture}`} 
                alt="Profile" 
                className="w-full h-full object-cover group-hover/avatar:scale-125 transition-transform duration-500"
              />
            ) : (
              <UserIcon size={20} strokeWidth={2.5} />
            )}
          </Link>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-8 pl-8 border-l-2 border-slate-200">
          <Link 
            to="/profile" 
            className="flex items-center gap-2.5 text-slate-900 hover:text-brand-blue transition-all text-xs font-black uppercase tracking-widest group italic"
          >
            <Settings size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-500 text-brand-blue" />
            <span>Settings</span>
          </Link>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2.5 text-white bg-brand-red px-6 py-2.5 rounded-xl hover:bg-slate-900 transition-all text-xs font-black uppercase tracking-widest group italic shadow-lg shadow-brand-red/20 border-2 border-white/20"
          >
            <LogOut size={18} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
            <span>Logout</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b-4 border-brand-blue shadow-2xl lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col p-6 gap-2">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all font-black uppercase tracking-widest text-xs ${
                    isActive ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/30' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={18} />
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-3">
              <button 
                onClick={handleLogout}
                className="w-full py-4 bg-brand-red text-white text-xs font-black rounded-xl text-center uppercase tracking-widest shadow-lg shadow-brand-red/20 flex items-center justify-center gap-3"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;