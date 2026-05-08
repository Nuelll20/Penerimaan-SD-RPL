import React, { useState } from 'react';
import { Mail, Lock, LogIn, ChevronRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { DB } from '../db';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onSwitch: () => void;
  onForgot: () => void;
}

export default function LoginPage({ onLogin, onSwitch, onForgot }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const users = DB.getUsers();
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        onLogin(user);
        DB.addLog({
          userId: user.id,
          action: 'LOGIN',
          details: `User ${user.fullName} logged in successfully`,
        });
      } else {
        setError('Email atau password salah. Silakan coba lagi.');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="py-20 flex justify-center items-center px-4 bg-background-soft min-h-[calc(100vh-140px)]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[32px] shadow-soft overflow-hidden border border-soft"
      >
        <div className="p-8 md:p-10">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-primary-light rounded-2xl flex items-center justify-center text-primary mx-auto mb-6 shrink-0">
              <LogIn className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-display font-bold text-slate-900 leading-tight">Selamat Datang</h2>
            <p className="text-slate-500 mt-2 font-medium">Masuk ke portal PPDB SD IT Cahaya untuk memantau pendaftaran putra-putri Anda.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 border border-red-100 rounded-2xl flex gap-3 text-red-600 text-sm font-medium"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </motion.div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Anda</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input 
                  type="email"
                  required
                  placeholder="contoh: budi@gmail.com"
                  className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-slate-300 font-medium"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Kata Sandi</label>
                <button 
                  type="button"
                  onClick={onForgot} 
                  className="text-primary text-xs font-bold hover:underline"
                >
                  Lupa Password?
                </button>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  className="block w-full pl-11 pr-12 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-slate-300 font-medium tracking-widest"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-300 hover:text-slate-500 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-blue-glow hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:transform-none flex items-center justify-center gap-3 text-lg"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Memproses...
                </>
              ) : (
                <>
                  Masuk Sekarang <ChevronRight className="w-5 h-5 opacity-50" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-slate-400 font-medium">
              Belum punya akun?{' '}
              <button 
                onClick={onSwitch}
                className="text-primary font-bold hover:underline"
              >
                Daftar Akun Baru
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
