import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const PublicNavbar = () => {
  const { user, token } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);

  const getDashboardPath = () => {
    if (user?.role === 'admin') return '/admin/dashboard';
    if (user?.role === 'psikolog') return '/psikolog/dashboard';
    return '/chat';
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/fitur", label: "Fitur Digital" },
    { to: "/layanan", label: "Layanan Biro" },
    { to: "/keunggulan", label: "Keunggulan" },
    { to: "/articles", label: "Artikel" },
    { to: "/kontak", label: "Kontak & Jadwal" },
  ];

  return (
    <nav className="h-20 bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-[100] px-6 lg:px-24 flex items-center justify-between shadow-sm">
      <Link to="/" className="flex items-center gap-4 group shrink-0">
        <div className="w-11 h-11 bg-white p-0.5 rounded-xl border border-gray-100 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105 shadow-inner">
          <img src="/logo-copin.jpeg" alt="Logo" className="w-full h-full object-contain" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-black text-gray-900 tracking-tighter uppercase leading-none">Copin</span>
          <span className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] mt-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            Professional
          </span>
        </div>
      </Link>
      
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-5">
        {navLinks.map((link) => (
          <Link 
            key={link.to} 
            to={link.to} 
            className="text-[10px] font-black text-gray-500 hover:text-blue-600 uppercase tracking-widest transition-all"
          >
            {link.label}
          </Link>
        ))}
        
        <div className="flex items-center gap-3 ml-4 pl-8 border-l border-gray-100">
          {token ? (
            <Link to={getDashboardPath()} className="px-8 py-3 bg-blue-600 text-white text-[10px] font-black rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all uppercase tracking-widest flex items-center gap-3">
              <LayoutDashboard size={14} />
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="px-6 py-2.5 text-[10px] font-black text-gray-900 hover:bg-gray-50 rounded-xl transition-all uppercase tracking-widest">
                Masuk
              </Link>
              <Link to="/register" className="px-6 py-2.5 bg-blue-600 text-white text-[10px] font-black rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all uppercase tracking-widest">
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="lg:hidden p-2 text-gray-900 hover:bg-gray-100 rounded-xl transition-all"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.to} 
                to={link.to} 
                onClick={() => setIsOpen(false)}
                className="text-sm font-black text-gray-900 hover:text-blue-600 uppercase tracking-widest transition-all p-2 border-b border-gray-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              {token ? (
                <Link 
                  to={getDashboardPath()} 
                  onClick={() => setIsOpen(false)}
                  className="w-full py-4 bg-blue-600 text-white text-xs font-black rounded-xl text-center uppercase tracking-widest shadow-lg shadow-blue-100"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    onClick={() => setIsOpen(false)}
                    className="w-full py-4 border border-gray-200 text-gray-900 text-xs font-black rounded-xl text-center uppercase tracking-widest"
                  >
                    Masuk
                  </Link>
                  <Link 
                    to="/register" 
                    onClick={() => setIsOpen(false)}
                    className="w-full py-4 bg-blue-600 text-white text-xs font-black rounded-xl text-center uppercase tracking-widest shadow-lg shadow-blue-100"
                  >
                    Daftar Gratis
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;
