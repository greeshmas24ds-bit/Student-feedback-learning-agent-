import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { motion } from 'motion/react';
import { Brain, TrendingUp, MessageSquare, AlertCircle, Star, Terminal } from 'lucide-react';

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

export default function Dashboard({ items }: { items: FeedbackItem[] }) {
  const sentimentStats = [
    { name: 'Positive', val: items.filter(i => i.analysis.sentiment === 'Positive').length, color: '#10B981' },
    { name: 'Neutral', val: items.filter(i => i.analysis.sentiment === 'Neutral').length, color: '#F59E0B' },
    { name: 'Negative', val: items.filter(i => i.analysis.sentiment === 'Negative').length, color: '#EF4444' },
  ];

  const avgRating = items.length > 0 
    ? (items.reduce((acc, curr) => acc + curr.rating, 0) / items.length).toFixed(1)
    : "0.0";

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-3xl shadow-sm border border-brand-100 flex flex-col justify-between"
        >
          <div className="flex items-center gap-3 text-brand-600 mb-4">
            <TrendingUp size={20} />
            <span className="text-sm font-semibold">Average Rating</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-slate-800 font-display">{avgRating}</span>
            <span className="text-slate-400">/ 5.0</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-3xl shadow-sm border border-brand-100 md:col-span-2"
        >
          <div className="flex items-center gap-3 text-brand-600 mb-4">
            <Brain size={20} />
            <span className="text-sm font-semibold">AI Learning Agent Suggestion</span>
          </div>
          <p className="text-slate-700 italic leading-relaxed">
            {items.length > 0 
              ? `"${items[0].analysis.suggestion}"`
              : "Submit feedback to see AI-generated pedagogical suggestions."}
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-brand-100 h-96"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-6 font-display">Sentiment Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie 
                data={sentimentStats} 
                dataKey="val" 
                innerRadius={70} 
                outerRadius={100} 
                paddingAngle={8}
                stroke="none"
              >
                {sentimentStats.map((entry, index) => <Cell key={index} fill={entry.color} />)}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-brand-100 h-96"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-6 font-display">Common Issues & Keywords</h3>
          <div className="flex flex-wrap gap-3">
            {items.flatMap(i => i.analysis.keywords).slice(0, 15).map((keyword, idx) => (
              <span 
                key={idx} 
                className="px-4 py-2 bg-brand-50 text-brand-600 rounded-full text-sm font-medium border border-brand-100"
              >
                #{keyword}
              </span>
            ))}
            {items.length === 0 && <p className="text-slate-400">No keywords extracted yet.</p>}
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] shadow-sm border border-brand-100 overflow-hidden"
      >
        <div className="p-8 border-b border-brand-50">
          <h3 className="text-lg font-bold text-slate-800 font-display">Recent Feedback Feed</h3>
        </div>
        <div className="divide-y divide-brand-50">
          {items.map((item) => (
            <div key={item.id} className="p-8 hover:bg-brand-50/30 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-slate-800">{item.subject}</h4>
                  <p className="text-sm text-slate-500">Teacher: {item.teacher}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      item.analysis.masteryCategory === 'Mastered' ? 'text-green-600' :
                      item.analysis.masteryCategory === 'Needs Review' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {item.analysis.masteryCategory}
                    </span>
                    <div className="w-24 bg-slate-100 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          item.analysis.masteryCategory === 'Mastered' ? 'bg-green-500' :
                          item.analysis.masteryCategory === 'Needs Review' ? 'bg-red-500' :
                          'bg-yellow-500'
                        }`}
                        style={{ width: `${item.masteryScore}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.analysis.sentiment === 'Positive' ? 'bg-green-100 text-green-700' :
                      item.analysis.sentiment === 'Negative' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {item.analysis.sentiment}
                    </span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < item.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">"{item.comment}"</p>
              <div className="flex items-center gap-2 text-brand-600 text-xs font-semibold bg-brand-50 w-fit px-3 py-1.5 rounded-lg">
                <Brain size={14} />
                <span>AI Insight: {item.analysis.suggestion}</span>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="p-12 text-center text-slate-400">
              <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
              <p>No feedback submitted yet.</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
