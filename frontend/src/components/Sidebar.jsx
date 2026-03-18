import { Link, useLocation } from 'react-router-dom';
import { Home, MessageCircle, Calendar, FileText, Settings, BarChart3, BookOpen, Users, Bot, MessageSquare, History, Package, AlertCircle, ShieldCheck } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const Sidebar = () => {
  const { user, theme } = useAuthStore();
  const location = useLocation();

  const getLinks = () => {
    const role = user?.role?.toLowerCase();
    
    // User-specific menu structure
    if (role === 'user') {
      const userItems = [
        { 
          id: 'home', 
          label: 'Beranda', 
          icon: Home, 
          path: '/dashboard',
          access: ['user']
        },
        { 
          id: 'chat', 
          label: 'Chat Konsultasi', 
          icon: MessageCircle, 
          path: '/chat',
          access: ['user']
        },
        { 
          id: 'booking_psikolog', 
          label: 'Booking Psikolog', 
          icon: Calendar, 
          path: '/booking',
          access: ['user']
        },
        { 
          id: 'riwayat', 
          label: 'Riwayat Konsultasi', 
          icon: History, 
          path: '/history',
          access: ['user']
        },
        { 
          id: 'artikel_edukasi', 
          label: 'Artikel Edukasi', 
          icon: BookOpen, 
          path: '/articles',
          access: ['user']
        },
        { 
          id: 'pengaturan', 
          label: 'Pengaturan Profil', 
          icon: Settings, 
          path: '/profile',
          access: ['user']
        },
      ];
      return userItems;
    }

    // Admin-specific grouped menu structure
    if (role === 'admin') {
      return {
        groups: [
          {
            id: 'dashboard',
            items: [
              { 
                id: 'dashboard', 
                label: 'Dashboard Admin', 
                icon: BarChart3, 
                path: '/admin/dashboard',
                access: ['admin']
              },
            ]
          },
          {
            id: 'layanan',
            label: 'Operasional',
            items: [
              { 
                id: 'jadwal', 
                label: 'Jadwal Sesi', 
                icon: Calendar, 
                path: '/admin/schedule',
                access: ['admin']
              },
              { 
                id: 'booking', 
                label: 'Manajemen Booking', 
                icon: Package, 
                path: '/admin/bookings',
                access: ['admin']
              },
              { 
                id: 'psikolog', 
                label: 'Daftar Psikolog', 
                icon: Users, 
                path: '/admin/psychologists',
                access: ['admin']
              },
            ]
          },
          {
            id: 'konten',
            label: 'Edukasi & FAQ',
            items: [
              { 
                id: 'knowledge', 
                label: 'Konfigurasi Chatbot', 
                icon: Bot, 
                path: '/admin/knowledge',
                access: ['admin']
              },
              { 
                id: 'artikel', 
                label: 'Artikel Web', 
                icon: BookOpen, 
                path: '/admin/articles',
                access: ['admin']
              },
              { 
                id: 'faq', 
                label: 'FAQ Landing', 
                icon: MessageCircle, 
                path: '/admin/landing?tab=faq',
                access: ['admin']
              },
            ]
          },
          {
            id: 'sistem',
            label: 'Infrastruktur',
            items: [
              { 
                id: 'user', 
                label: 'Database Pengguna', 
                icon: Users, 
                path: '/admin/users',
                access: ['admin']
              },
            ]
          },
        ]
      };
    }

    // Psikolog menu structure
    return {
      groups: [
        {
          id: 'overview',
          items: [
            { 
              id: 'dashboard', 
              label: 'Dashboard Klinis', 
              icon: BarChart3, 
              path: '/psikolog/dashboard',
              access: ['psikolog']
            },
          ]
        },
        {
          id: 'layanan',
          label: 'Manajemen Sesi',
          items: [
            { 
              id: 'jadwal_booking', 
              label: 'Jadwal & Booking', 
              icon: Calendar, 
              path: '/psikolog/schedule',
              access: ['psikolog']
            },
          ]
        },
        {
          id: 'konten',
          label: 'Validasi',
          items: [
            { 
              id: 'validasi_artikel', 
              label: 'Review Artikel', 
              icon: BookOpen, 
              path: '/psikolog/articles',
              access: ['psikolog']
            },
          ]
        },
      ]
    };
  };

  const links = getLinks();
  const currentRole = user?.role?.toLowerCase();
  
  const getRoleBranding = () => {
    switch(currentRole) {
      case 'admin':
        return {
          label: 'System Administrator',
          color: 'bg-rose-600',
          shadow: 'shadow-rose-500/40',
          icon: ShieldCheck
        };
      case 'psikolog':
        return {
          label: 'Psikolog Profesional',
          color: 'bg-emerald-600',
          shadow: 'shadow-emerald-500/40',
          icon: ShieldCheck
        };
      default:
        return {
          label: 'User Member',
          color: 'bg-brand-blue',
          shadow: 'shadow-brand-blue/40',
          icon: ShieldCheck
        };
    }
  };

  const branding = getRoleBranding();
  const isAdmin = currentRole === 'admin';
  const isPsikolog = currentRole === 'psikolog';
  const isGroupedStructure = (isAdmin || isPsikolog) && links.groups;

  return (
    <div className="hidden lg:flex w-72 bg-white border-r border-slate-200 h-[calc(100vh-80px)] sticky top-20 p-6 flex-col shrink-0 z-20 overflow-y-auto custom-scrollbar">
      {/* Premium Role Indicator */}
      <div className="mb-8">
        <div className={`px-5 py-5 rounded-3xl bg-slate-900 text-white border border-white/10 flex items-center gap-4 group shadow-xl transition-all hover:scale-[1.02]`}>
          <div className={`p-2.5 rounded-xl ${branding.color} ${branding.shadow} shadow-lg transition-transform group-hover:rotate-6 border border-white/10`}>
            <branding.icon size={22} className="text-white" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-none mb-1.5">Access Level</span>
            <span className="text-[13px] font-black text-white tracking-tight leading-none uppercase truncate">{branding.label}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-6">
        {isGroupedStructure ? (
          links.groups.map((group, groupIdx) => (
            <div key={groupIdx} className={groupIdx > 0 ? 'mt-8 pt-6 border-t border-slate-100' : ''}>
              {group.label && (
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em] px-4 mb-4">
                  {group.label}
                </p>
              )}
              <div className="space-y-1.5">
                {group.items.map((link, idx) => {
                  const Icon = link.icon;
                  const currentPath = location.pathname.replace(/\/$/, '') || '/';
                  const linkPath = link.path.split('?')[0].replace(/\/$/, '') || '/';
                  const isActive = currentPath === linkPath;
                  
                  return (
                    <Link
                      key={idx}
                      to={link.path}
                      className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative ${
                        isActive 
                          ? `${branding.color} text-white shadow-lg ${branding.shadow} font-bold` 
                          : 'text-slate-600 font-semibold hover:bg-slate-50 hover:text-brand-blue'
                      }`}
                    >
                      {isActive && (
                        <div className="absolute left-0 w-1.5 h-6 bg-white rounded-r-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                      )}
                      <div className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-blue'} transition-colors`}>
                        <Icon size={19} strokeWidth={isActive ? 2.5 : 2} />
                      </div>
                      <span className="text-[13px] tracking-tight">{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="space-y-1.5">
            {links.map((link, idx) => {
              const Icon = link.icon;
              const currentPath = location.pathname.replace(/\/$/, '') || '/';
              const linkPath = link.path.split('?')[0].replace(/\/$/, '') || '/';
              const isActive = currentPath === linkPath;
              
              return (
                <Link
                  key={idx}
                  to={link.path}
                  className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative ${
                    isActive 
                      ? `${branding.color} text-white shadow-lg ${branding.shadow} font-bold` 
                      : 'text-slate-600 font-semibold hover:bg-slate-50 hover:text-brand-blue'
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 w-1.5 h-6 bg-white rounded-r-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                  )}
                  <div className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-blue'} transition-colors`}>
                    <Icon size={19} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className="text-[13px] tracking-tight">{link.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Modern System Status */}
      <div className="mt-8 pt-6 border-t border-slate-100">
        <div className="px-5 py-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between group transition-all hover:bg-white hover:shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">System Live</span>
          </div>
          <span className="text-[9px] text-slate-400 font-mono font-bold px-2 py-1 bg-white rounded-lg border border-slate-100 shadow-sm">v2.1.0</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;