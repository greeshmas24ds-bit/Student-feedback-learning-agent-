import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Send, BookOpen, CheckCircle, Loader2 } from 'lucide-react';

const SUBJECTS = [
  "Analysis and Design Algorithm",
  "Microcontroller",
  "Database Management",
  "Discrete Mathematics",
  "Biology",
  "Universal Health and Values",
  "Mongo DB"
];

export default function FeedbackForm() {
  const [form, setForm] = useState({ subject: '', teacher: '', rating: 0, masteryScore: 75, comment: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.rating === 0 || !form.subject) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      
      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setForm({ subject: '', teacher: '', rating: 0, masteryScore: 75, comment: '' });
        }, 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-xl mx-auto bg-white border border-brand-100 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
    >
      <AnimatePresence>
        {submitted && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-6"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4"
            >
              <CheckCircle size={48} />
            </motion.div>
            <h3 className="text-2xl font-bold text-slate-800 font-display">Feedback Sent!</h3>
            <p className="text-slate-500 mt-2">The AI Learning Agent is now analyzing your input for the teacher.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-brand-100 text-brand-600 rounded-2xl">
          <BookOpen size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 font-display">Submit Feedback</h2>
          <p className="text-sm text-slate-500">Help your teachers improve the course</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Select Subject</label>
          <select 
            className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-brand-400 focus:bg-white outline-none transition appearance-none cursor-pointer"
            value={form.subject}
            onChange={e => setForm({...form, subject: e.target.value})}
            required
          >
            <option value="" disabled>Choose a subject...</option>
            {SUBJECTS.map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Teacher Name</label>
          <input 
            placeholder="e.g. Dr. Smith" 
            className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-brand-400 focus:bg-white outline-none transition"
            onChange={e => setForm({...form, teacher: e.target.value})} 
            value={form.teacher}
            required 
          />
        </div>

        <div className="bg-brand-50/50 p-6 rounded-3xl border border-brand-100">
          <label className="block text-sm font-semibold text-slate-700 mb-4 ml-1">
            Mastery Score: <span className="text-brand-600 font-bold">{form.masteryScore}%</span>
          </label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={form.masteryScore}
            onChange={e => setForm({...form, masteryScore: parseInt(e.target.value)})}
            className="w-full h-2 bg-brand-200 rounded-lg appearance-none cursor-pointer accent-brand-600 mb-4"
          />
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${form.masteryScore}%` }}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                form.masteryScore >= 80 ? 'bg-green-500' : 
                form.masteryScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
            ></motion.div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>Needs Review</span>
            <span>Developing</span>
            <span>Mastered</span>
          </div>
        </div>

        <div className="bg-brand-50/50 p-6 rounded-3xl border border-brand-100">
          <label className="block text-sm font-semibold text-center text-slate-700 mb-4">Overall Experience</label>
          <div className="flex gap-4 justify-center">
            {[1, 2, 3, 4, 5].map(s => (
              <motion.button
                type="button"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                key={s} 
                onClick={() => setForm({...form, rating: s})}
                className={`transition-colors ${form.rating >= s ? 'text-yellow-400' : 'text-slate-300'}`}
              >
                <Star size={36} fill={form.rating >= s ? "currentColor" : "none"} />
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Detailed Comment</label>
          <textarea 
            placeholder="What did you like? What could be improved? How was the teaching speed?" 
            rows={4} 
            className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-brand-400 focus:bg-white outline-none transition resize-none"
            onChange={e => setForm({...form, comment: e.target.value})} 
            value={form.comment}
            required 
          />
        </div>

        <button 
          disabled={loading} 
          className={`w-full py-4 bg-brand-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-700 transition shadow-xl shadow-brand-200 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="animate-spin h-5 w-5" />
              Agent is Analyzing...
            </span>
          ) : <><Send size={18}/> Submit Feedback</>}
        </button>
      </form>
    </motion.div>
  );
}
