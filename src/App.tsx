import { useState, useEffect } from 'react';
import FeedbackForm from './components/FeedbackForm';
import Dashboard from './components/Dashboard';
import LogsView from './components/LogsView';
import Auth from './components/Auth';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, LayoutDashboard, MessageSquarePlus, LogOut, User as UserIcon, Terminal } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [view, setView] = useState<'dashboard' | 'logs'>('dashboard');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/feedback');
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'teacher') {
      setRole('teacher');
      fetchData();
    } else if (user) {
      setRole('student');
    }
  }, [user]);

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-brand-50 pb-20">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <header className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-200">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              Student Feedback Learning Agent
            </h1>
          </header>

          <div className="flex items-center gap-6">
            {user.role === 'teacher' && (
              <div className="bg-slate-100 p-1 rounded-2xl flex gap-1">
                <button 
                  onClick={() => setRole('student')} 
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                    role === 'student' 
                      ? 'bg-white shadow-sm text-brand-600' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <MessageSquarePlus size={18} />
                  Student View
                </button>
                <button 
                  onClick={() => { setRole('teacher'); setView('dashboard'); }} 
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                    role === 'teacher' && view === 'dashboard'
                      ? 'bg-white shadow-sm text-brand-600' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </button>
                <button 
                  onClick={() => { setRole('teacher'); setView('logs'); }} 
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                    role === 'teacher' && view === 'logs'
                      ? 'bg-white shadow-sm text-brand-600' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Terminal size={18} />
                  System Logs
                </button>
              </div>
            )}

            <div className="flex items-center gap-4 pl-6 border-l border-brand-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">{user.username}</p>
                <p className="text-xs text-slate-500 capitalize">{user.role}</p>
              </div>
              <button 
                onClick={() => setUser(null)}
                className="p-2.5 bg-slate-100 text-slate-500 rounded-xl hover:bg-red-50 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-12 px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {role === 'student' ? (
              <div className="py-8">
                <div className="text-center mb-12">
                  <p className="text-sm font-bold text-brand-600 tracking-[0.3em] uppercase mb-3">
                    Sai Vidya Institute of Technology
                  </p>
                  <h2 className="text-4xl font-bold text-slate-800 mb-4 font-display">Share Your Thoughts</h2>
                  <p className="text-slate-500 max-w-lg mx-auto">
                    Welcome back, <span className="text-brand-600 font-bold">{user.username}</span>. 
                    Your feedback helps us create a better learning experience.
                  </p>
                </div>
                <FeedbackForm />
              </div>
            ) : view === 'dashboard' ? (
              <div className="py-4">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-4xl font-bold text-slate-800 mb-2 font-display">Teacher Dashboard</h2>
                    <p className="text-slate-500">Real-time analysis and pedagogical insights powered by AI.</p>
                  </div>
                  <button 
                    onClick={fetchData}
                    className="px-4 py-2 bg-white border border-brand-100 rounded-xl text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
                  >
                    Refresh Data
                  </button>
                </div>
                <Dashboard items={data} />
              </div>
            ) : (
              <div className="py-4">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-4xl font-bold text-slate-800 mb-2 font-display">System Activity Logs</h2>
                    <p className="text-slate-500">Raw event stream from the AI Learning Agent.</p>
                  </div>
                  <button 
                    onClick={fetchData}
                    className="px-4 py-2 bg-white border border-brand-100 rounded-xl text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
                  >
                    Refresh Logs
                  </button>
                </div>
                <LogsView items={data} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
