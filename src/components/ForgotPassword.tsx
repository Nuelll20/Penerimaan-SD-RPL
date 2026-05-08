import React, { useState } from 'react';
import { Mail, ChevronLeft, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export default function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="py-20 flex justify-center items-center px-4 bg-background-soft min-h-[calc(100vh-140px)]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[32px] shadow-soft overflow-hidden border border-soft p-8 md:p-10"
      >
        {!sent ? (
          <>
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-primary-light rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                <Mail className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-display font-bold text-slate-900 leading-tight">Lupa Kata Sandi?</h2>
              <p className="text-slate-500 mt-2 font-medium">Beri tahu kami email Anda, kami akan mengirimkan tautan pemulihan.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Akun Anda</label>
                <input 
                  type="email"
                  required
                  placeholder="budi@email.com"
                  className="block w-full px-4 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-slate-300 font-medium"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <button 
                disabled={loading}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-blue-glow hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
              >
                {loading ? "Mengirim..." : <><Send className="w-4 h-4 opacity-50" /> Kirim Tautan Reset</>}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Email Terkirim!</h2>
            <p className="text-slate-500 mb-8 font-medium italic">Silakan periksa kotak masuk email Anda.</p>
          </div>
        )}

        <button 
          onClick={onBack}
          className="w-full mt-8 flex items-center justify-center gap-2 text-slate-400 font-bold hover:text-slate-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Kembali ke Login
        </button>
      </motion.div>
    </div>
  );
}
