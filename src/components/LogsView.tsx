import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, Activity, ShieldCheck, Clock } from 'lucide-react';

interface FeedbackItem {
  id: string;
  subject: string;
  teacher: string;
  rating: number;
  masteryScore: number;
  comment: string;
  analysis: {
    sentiment: 'Positive' | 'Neutral' | 'Negative';
    keywords: string[];
    suggestion: string;
    masteryCategory: 'Mastered' | 'Developing' | 'Needs Review';
  };
  createdAt: string;
}

export default function LogsView({ items }: { items: FeedbackItem[] }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Uptime', value: '99.9%', icon: Activity, color: 'text-green-500' },
          { label: 'AI Engine', value: 'Gemini 3 Flash', icon: Cpu, color: 'text-blue-500' },
          { label: 'Security', value: 'Active', icon: ShieldCheck, color: 'text-emerald-500' },
          { label: 'Last Event', value: items.length > 0 ? new Date(items[0].createdAt).toLocaleTimeString() : 'N/A', icon: Clock, color: 'text-amber-500' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center gap-4"
          >
            <div className={`p-2 rounded-lg bg-slate-800 ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{stat.label}</p>
              <p className="text-white font-mono font-bold">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-950 rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-2xl"
      >
        <div className="bg-slate-900 px-8 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal size={18} className="text-brand-400" />
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">System Event Stream</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
          </div>
        </div>
        
        <div className="p-2 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-500 border-b border-slate-800">
                <th className="p-4 font-normal italic">TIMESTAMP</th>
                <th className="p-4 font-normal italic">EVENT_TYPE</th>
                <th className="p-4 font-normal italic">RESOURCE</th>
                <th className="p-4 font-normal italic">PAYLOAD_SUMMARY</th>
                <th className="p-4 font-normal italic text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              {items.map((item, idx) => (
                <tr key={item.id} className="border-b border-slate-900/50 hover:bg-slate-900/50 transition-colors group">
                  <td className="p-4 text-slate-500 whitespace-nowrap">
                    {new Date(item.createdAt).toISOString().replace('T', ' ').split('.')[0]}
                  </td>
                  <td className="p-4">
                    <span className="text-blue-400 font-bold">ANALYSIS_REQ</span>
                  </td>
                  <td className="p-4 text-slate-400">
                    /api/feedback/{item.id.slice(-6)}
                  </td>
                  <td className="p-4">
                    <span className="text-slate-500">{"{"}</span>
                    <span className="text-amber-400"> sentiment: </span>
                    <span className="text-slate-300">"{item.analysis.sentiment}"</span>
                    <span className="text-slate-500">, </span>
                    <span className="text-amber-400"> mastery: </span>
                    <span className="text-slate-300">"{item.analysis.masteryCategory}"</span>
                    <span className="text-slate-500"> {"}"}</span>
                  </td>
                  <td className="p-4 text-right">
                    <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-500 border border-green-500/20 font-bold">
                      SUCCESS
                    </span>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-slate-600 italic">
                    [SYSTEM_IDLE] No events recorded in the current session.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="bg-slate-900 px-8 py-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between items-center">
          <div className="flex gap-4">
            <span>TOTAL_EVENTS: {items.length}</span>
            <span>BUFFER_SIZE: 1024KB</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>LIVE_STREAM_ACTIVE</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
