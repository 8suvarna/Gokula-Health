import React, { useState, useEffect } from 'react';
import { GlassCard, Button, Input } from '../components/UI';
import { db } from '../data/db';
import { Cattle, Screen, MilkEntry } from '../types';
import { ArrowLeft, Save, Milk, Sun, Moon } from 'lucide-react';

export default function AddMilkScreen({ navigateTo, cattle: preselectedCattle }: { 
  navigateTo: (screen: Screen, data?: any) => void;
  cattle: Cattle | null;
}) {
  const [cattleList, setCattleList] = useState<Cattle[]>([]);
  const [selectedId, setSelectedId] = useState(preselectedCattle?.id || '');
  const [morning, setMorning] = useState<number>(0);
  const [evening, setEvening] = useState<number>(0);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    setCattleList(db.getCattle());
  }, []);

  const total = Number(morning) + Number(evening);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) {
      alert('Please select a cattle');
      return;
    }
    db.saveMilkEntry({
      cattleId: selectedId,
      date,
      morningMilk: Number(morning),
      eveningMilk: Number(evening),
      totalMilk: total
    });
    navigateTo('MILK_HISTORY');
  };

  return (
    <div className="flex-1 pb-10">
      <div className="p-6 pt-12 flex items-center gap-4">
        <button onClick={() => navigateTo('DASHBOARD')} className="p-2 bg-white/10 rounded-xl">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black">Milk Logging</h1>
      </div>

      <div className="px-6">
        <GlassCard className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-sm font-medium ml-1 text-white/80">Select Cattle</label>
              <select 
                className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white focus:outline-none"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                required
              >
                <option value="" className="bg-slate-900">Choose Cattle...</option>
                {cattleList.map(c => (
                  <option key={c.id} value={c.id} className="bg-slate-900">{c.name} ({c.breed})</option>
                ))}
              </select>
            </div>

            <Input 
              label="Date" 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium ml-1 text-white/80 flex items-center gap-1">
                  <Sun size={14} className="text-yellow-400" /> Morning (L)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
                  value={morning}
                  onChange={(e) => setMorning(Number(e.target.value))}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium ml-1 text-white/80 flex items-center gap-1">
                  <Moon size={14} className="text-sky-400" /> Evening (L)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
                  value={evening}
                  onChange={(e) => setEvening(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            <GlassCard className="p-6 bg-green-500/20 border-green-500/30 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-green-400 mb-1">Total Milk Production</p>
              <p className="text-5xl font-black text-white">{total.toFixed(1)} <span className="text-xl">Liters</span></p>
            </GlassCard>

            <Button type="submit" className="w-full h-14 mt-4">
              <Save size={20} />
              Save Milk Entry
            </Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
