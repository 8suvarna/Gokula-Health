import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/UI';
import { db } from '../data/db';
import { MilkEntry, Cattle, Screen } from '../types';
import { ArrowLeft, TrendingUp, BarChart3, PieChart } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Cell, PieChart as RePieChart, Pie 
} from 'recharts';
import BottomNav from '../components/BottomNav';
import { formatDate } from '../lib/utils';

export default function AnalyticsScreen({ navigateTo }: { navigateTo: (screen: Screen) => void }) {
  const [entries, setEntries] = useState<MilkEntry[]>([]);
  const [cattle, setCattle] = useState<Cattle[]>([]);

  useEffect(() => {
    setEntries(db.getMilkEntries());
    setCattle(db.getCattle());
  }, []);

  // Prepare data for Daily Trend (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const chartData = last7Days.map(date => {
    const dayTotal = entries
      .filter(e => e.date === date)
      .reduce((sum, e) => sum + e.totalMilk, 0);
    return {
      name: date.split('-').slice(1).join('/'),
      total: dayTotal
    };
  });

  // Prepare data for highest producing cattle
  const cattleStats = cattle.map(c => {
    const total = entries
      .filter(e => e.cattleId === c.id)
      .reduce((sum, e) => sum + e.totalMilk, 0);
    return { name: c.name, total };
  }).sort((a, b) => b.total - a.total).slice(0, 5);

  const COLORS = ['#10b981', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="flex-1 pb-32 overflow-y-auto">
      <div className="p-6 pt-12 flex items-center gap-4">
        <button onClick={() => navigateTo('DASHBOARD')} className="p-2 bg-white/10 rounded-xl">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black">Analytics</h1>
      </div>

      <div className="px-6 space-y-6">
        {/* Production Trend */}
        <GlassCard className="p-6 bg-white/90">
          <div className="flex items-center gap-2 mb-6 text-sky-600">
            <TrendingUp size={20} />
            <h3 className="font-bold text-lg text-slate-800">Milk Production Trend (7 Days)</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(0,0,0,0.4)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="rgba(0,0,0,0.4)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '12px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  dot={{ fill: '#10b981', strokeWidth: 2 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Top Producers */}
        <GlassCard className="p-6 bg-white/90">
          <div className="flex items-center gap-2 mb-6 text-green-600">
            <BarChart3 size={20} />
            <h3 className="font-bold text-lg text-slate-800">Top Producing Cattle (Totals)</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cattleStats} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="rgba(0,0,0,0.6)" 
                  fontSize={10} 
                  width={60}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                   contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '12px' }}
                />
                <Bar dataKey="total" radius={[0, 10, 10, 0]} barSize={20}>
                  {cattleStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Summary Boxes */}
        <div className="grid grid-cols-2 gap-4 pb-4">
          <GlassCard className="p-4 text-center bg-white/90">
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total Record</p>
             <p className="text-3xl font-black text-slate-800">{entries.reduce((s, e) => s + e.totalMilk, 0).toFixed(0)} L</p>
          </GlassCard>
          <GlassCard className="p-4 text-center bg-white/90">
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Avg/Day</p>
             <p className="text-3xl font-black text-slate-800">
                {(entries.length > 0 ? entries.reduce((s, e) => s + e.totalMilk, 0) / entries.length : 0).toFixed(1)} L
             </p>
          </GlassCard>
        </div>
      </div>

      <BottomNav currentScreen="ANALYTICS" navigateTo={navigateTo} />
    </div>
  );
}
