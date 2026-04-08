import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, GraduationCap, ArrowRight, Loader2 } from 'lucide-react';

interface AuthProps {
  onLogin: (user: any) => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'student' as 'student' | 'teacher'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = isLogin ? '/api/login' : '/api/signup';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (response.ok) {
        onLogin(data);
      } else {
        setError(data.error || 'Something went wrong');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative p-6 overflow-hidden bg-slate-900">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-brand-950 to-slate-900" />
      <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.15),transparent_50%)]" />

      {/* Institute Title */}
      <motion.div 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mb-10 text-center px-4 flex flex-col md:flex-row items-center justify-center gap-6"
      >
        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-white text-2xl md:text-5xl font-black tracking-[0.15em] font-display drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)] uppercase leading-tight">
            SAI VIDYA INSTITUTE<br className="hidden md:block" /> OF TECHNOLOGY
          </h2>
          <div className="h-1.5 w-32 bg-brand-500 mt-4 rounded-full shadow-[0_0_20px_rgba(14,165,233,0.9)]" />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-md w-full bg-white/95 backdrop-blur-md rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-10 border border-white/20 relative z-10"
      >
        <div className="text-center mb-10">
          <div className="mb-6">
            <p className="text-[10px] font-bold text-brand-600 tracking-[0.2em] uppercase">
              Sai Vidya Institute of Technology
            </p>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 font-display">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-slate-500 mt-2">
            {isLogin ? 'Login to your learning agent' : 'Join the student feedback platform'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text"
                placeholder="Username"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-brand-400 focus:bg-white outline-none transition"
                value={form.username}
                onChange={e => setForm({...form, username: e.target.value})}
                required={!isLogin}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="email"
              placeholder="Email Address"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-brand-400 focus:bg-white outline-none transition"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="password"
              placeholder="Password"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-brand-400 focus:bg-white outline-none transition"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              required
            />
          </div>

          {!isLogin && (
            <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
              <button 
                type="button"
                onClick={() => setForm({...form, role: 'student'})}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition ${form.role === 'student' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500'}`}
              >
                Student
              </button>
              <button 
                type="button"
                onClick={() => setForm({...form, role: 'teacher'})}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition ${form.role === 'teacher' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500'}`}
              >
                Teacher
              </button>
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm text-center font-medium bg-red-50 py-2 rounded-xl border border-red-100">
              {error}
            </p>
          )}

          <button 
            disabled={loading}
            className="w-full py-4 bg-brand-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-700 transition shadow-xl shadow-brand-200 disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                {isLogin ? 'Login' : 'Sign Up'}
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-brand-600 font-bold hover:underline"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
