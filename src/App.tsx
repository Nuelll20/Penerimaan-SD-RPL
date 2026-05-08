import React, { useState, useEffect } from 'react';
import { LogOut, User as UserIcon, Bell, Menu, X, ChevronRight, LayoutDashboard, FileText, PieChart, Users, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, ChildData, UserRole } from './types';
import { DB, seedData } from './db';
import { cn } from './lib/utils';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import DashboardOrangTua from './components/DashboardOrangTua';
import AdminDashboard from './components/AdminDashboard';
import PengumumanPage from './components/PengumumanPage';
import ForgotPassword from './components/ForgotPassword';

type Page = 'LANDING' | 'LOGIN' | 'REGISTER' | 'DASHBOARD' | 'ADMIN' | 'PENGUMUMAN' | 'FORGOT_PASSWORD';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('LANDING');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);

  useEffect(() => {
    seedData();
    const savedUser = localStorage.getItem('current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      const user = JSON.parse(savedUser);
      setCurrentPage(user.role === 'ADMIN' ? 'ADMIN' : 'DASHBOARD');
    }
  }, []);

  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
      setCurrentUser(null);
      localStorage.removeItem('current_user');
      setCurrentPage('LANDING');
    }
  };

  const loginUser = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('current_user', JSON.stringify(user));
    setCurrentPage(user.role === 'ADMIN' ? 'ADMIN' : 'DASHBOARD');
  };

  const addNotification = (message: string) => {
    setNotifications(prev => [message, ...prev].slice(0, 5));
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'LANDING':
        return <LandingPage onStart={() => setCurrentPage('REGISTER')} />;
      case 'LOGIN':
        return <LoginPage onLogin={loginUser} onSwitch={() => setCurrentPage('REGISTER')} onForgot={() => setCurrentPage('FORGOT_PASSWORD')} />;
      case 'REGISTER':
        return <RegisterPage onRegister={loginUser} onSwitch={() => setCurrentPage('LOGIN')} />;
      case 'DASHBOARD':
        return currentUser ? <DashboardOrangTua user={currentUser} addNotification={addNotification} /> : <LoginPage onLogin={loginUser} onSwitch={() => setCurrentPage('REGISTER')} onForgot={() => setCurrentPage('FORGOT_PASSWORD')} />;
      case 'ADMIN':
        return currentUser?.role === 'ADMIN' ? <AdminDashboard addNotification={addNotification} /> : <LoginPage onLogin={loginUser} onSwitch={() => setCurrentPage('REGISTER')} onForgot={() => setCurrentPage('FORGOT_PASSWORD')} />;
      case 'PENGUMUMAN':
        return <PengumumanPage />;
      case 'FORGOT_PASSWORD':
        return <ForgotPassword onBack={() => setCurrentPage('LOGIN')} />;
      default:
        return <LandingPage onStart={() => setCurrentPage('REGISTER')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-soft flex flex-col font-sans text-slate-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-soft px-4 sm:px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('LANDING')}>
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
            S
          </div>
          <div>
            <h1 className="text-lg font-bold text-primary leading-none">PPDB Online</h1>
            <p className="text-[10px] text-slate-500 font-medium tracking-wide">SD IT CAHAYA • 2024/2025</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6 text-sm font-semibold text-slate-600">
            <button 
              onClick={() => setCurrentPage('LANDING')} 
              className={cn("pb-1 transition-colors hover:text-primary", currentPage === 'LANDING' ? "text-primary border-b-2 border-primary" : "")}
            >
              Beranda
            </button>
            <button 
              onClick={() => setCurrentPage('PENGUMUMAN')} 
              className={cn("pb-1 transition-colors hover:text-primary", currentPage === 'PENGUMUMAN' ? "text-primary border-b-2 border-primary" : "")}
            >
              Pengumuman
            </button>
            <button className="hover:text-primary transition-colors">Panduan</button>
            <button className="hover:text-primary transition-colors">FAQ</button>
          </div>

          {!currentUser ? (
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <button 
                onClick={() => setCurrentPage('LOGIN')}
                className="px-4 py-2 text-primary font-bold hover:bg-primary-light rounded-xl transition-colors"
              >
                Masuk
              </button>
              <button 
                onClick={() => setCurrentPage('REGISTER')}
                className="px-6 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-primary-dark transition-all transform hover:-translate-y-0.5"
              >
                Daftar
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="relative">
                <button 
                  onClick={() => setShowNotifPanel(!showNotifPanel)}
                  className="p-2 text-slate-400 hover:text-primary transition-all relative"
                >
                  <Bell className="w-6 h-6" />
                  {notifications.length > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                  )}
                </button>
                <AnimatePresence>
                  {showNotifPanel && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-soft overflow-hidden"
                    >
                      <div className="p-4 border-b border-soft flex justify-between items-center bg-background-soft">
                        <span className="font-bold text-sm uppercase tracking-wider text-slate-500">Notifikasi</span>
                        <button onClick={() => setNotifications([])} className="text-xs text-primary font-bold">Hapus Semua</button>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-8 text-center text-slate-400">
                            <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                            <p className="text-sm">Tidak ada notifikasi baru</p>
                          </div>
                        ) : (
                          notifications.map((n, i) => (
                            <div key={i} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors">
                              <p className="text-sm text-slate-700 font-medium">{n}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="text-right cursor-pointer" onClick={() => setCurrentPage(currentUser.role === 'ADMIN' ? 'ADMIN' : 'DASHBOARD')}>
                <p className="text-xs font-bold leading-none">{currentUser.fullName}</p>
                <p className="text-[10px] text-slate-500 font-medium">{currentUser.role === 'ADMIN' ? 'Administrator' : 'Orang Tua Murid'}</p>
              </div>
              <div className="w-10 h-10 bg-primary-light rounded-full border-2 border-white shadow-sm flex items-center justify-center font-bold text-primary">
                {currentUser.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <button 
                onClick={handleLogout}
                className="ml-2 p-2 text-slate-400 hover:text-red-500 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-slate-600"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-soft overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <button 
                  onClick={() => { setCurrentPage('LANDING'); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-3 text-slate-700 font-bold hover:bg-background-soft rounded-2xl transition-colors"
                >
                  Beranda
                </button>
                <button 
                  onClick={() => { setCurrentPage('PENGUMUMAN'); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-3 text-slate-700 font-bold hover:bg-background-soft rounded-2xl transition-colors"
                >
                  Pengumuman
                </button>
                {!currentUser ? (
                  <div className="pt-4 flex flex-col gap-3">
                    <button 
                      onClick={() => { setCurrentPage('LOGIN'); setIsMenuOpen(false); }}
                      className="w-full px-4 py-3 text-primary font-bold hover:bg-primary-light rounded-2xl transition-colors border border-primary/20"
                    >
                      Masuk
                    </button>
                    <button 
                      onClick={() => { setCurrentPage('REGISTER'); setIsMenuOpen(false); }}
                      className="w-full px-4 py-4 bg-primary text-white font-bold rounded-2xl shadow-blue-glow"
                    >
                      Daftar Sekarang
                    </button>
                  </div>
                ) : (
                  <div className="pt-4 flex flex-col gap-3">
                    <button 
                      onClick={() => { setCurrentPage(currentUser.role === 'ADMIN' ? 'ADMIN' : 'DASHBOARD'); setIsMenuOpen(false); }}
                      className="w-full text-left px-4 py-3 bg-primary-light text-primary font-bold rounded-2xl"
                    >
                      Dashboard {currentUser.fullName.split(' ')[0]}
                    </button>
                    <button 
                      onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                      className="w-full px-4 py-3 text-red-500 font-bold flex items-center gap-2 hover:bg-red-50 rounded-2xl transition-colors"
                    >
                      <LogOut className="w-5 h-5" /> Logout
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-soft px-4 sm:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sistem Online</span>
          </div>
          <span className="text-xs text-slate-400 font-medium">Bantuan: (021) 9876-5432 | support@sd-itcahaya.sch.id</span>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-[10px] text-slate-400 font-medium italic">© 2024 Panitia PPDB SD IT Cahaya. Dikelola oleh Tim IT Sekolah.</p>
        </div>
      </footer>
    </div>
  );
}

