import React, { useState, useEffect } from 'react';
import { GlassCard, Button } from '../components/UI';
import { db } from '../data/db';
import { Cattle, Screen, MilkEntry, Reminder } from '../types';
import { Plus, Milk, Activity, Bell, ChevronRight, TrendingUp } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { formatDate, cn } from '../lib/utils';

export default function Dashboard({ navigateTo, onLogout }: { 
  navigateTo: (screen: Screen, data?: any) => void;
  onLogout: () => void;
}) {
  const [cattle, setCattle] = useState<Cattle[]>([]);
  const [milkEntries, setMilkEntries] = useState<MilkEntry[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const farmer = db.getCurrentFarmer();

  useEffect(() => {
    setCattle(db.getCattle());
    setMilkEntries(db.getMilkEntries());
    setReminders(db.getReminders());
  }, []);

  const pendingReminders = reminders.filter(r => !r.isCompleted).length;

  const totalMilkToday = milkEntries
    .filter(e => e.date === new Date().toISOString().split('T')[0])
    .reduce((sum, e) => sum + e.totalMilk, 0);

  return (
    <div className="flex-1 pb-40">
      {/* Design Header */}
      <header className="px-8 py-6 flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg border border-green-400">
            G
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Gokula-Health</h1>
            <p className="text-[10px] text-green-300 font-black tracking-widest uppercase">Cattle Health Tracker</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-white font-bold text-sm">{farmer?.name || 'Farmer'}</p>
            <p className="text-[10px] text-green-300/80 font-bold uppercase tracking-wider">Village Dairy #402</p>
          </div>
          
          <button 
             onClick={() => navigateTo('REMINDERS')}
             className="relative w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/20 shadow-lg hover:bg-white/20 transition-all"
          >
            <Bell size={24} />
            {pendingReminders > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-black">
                {pendingReminders}
              </span>
            )}
          </button>

          <button 
             onClick={() => navigateTo('PROFILE')}
             className="w-12 h-12 rounded-full border-2 border-white/40 overflow-hidden bg-slate-300 shadow-lg shrink-0"
          >
            {farmer?.photoUri ? (
              <img src={farmer.photoUri} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-600 text-sm font-bold">RK</div>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Design Grid */}
      <main className="grid grid-cols-12 gap-6 p-8">
        {/* Left Stats Col */}
        <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
          <GlassCard className="p-6 bg-white/80">
            <p className="text-xs text-slate-500 font-black uppercase tracking-widest mb-4">Total Livestock</p>
            <div className="flex items-end gap-2">
              <span className="text-6xl font-black text-green-700 leading-none">{cattle.length}</span>
              <span className="text-lg text-slate-600 font-bold mb-1 tracking-tight">Cattle</span>
            </div>
            <div className="mt-6 py-3 px-5 bg-green-50 rounded-full flex justify-between items-center border border-green-100">
              <span className="text-[10px] font-black text-green-800 uppercase tracking-widest">Active Herd</span>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 bg-white/80">
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs text-slate-500 font-black uppercase tracking-widest">Recent Logs</p>
              <TrendingUp size={16} className="text-green-500" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-100 rounded-2xl flex items-center justify-center text-xl">🥛</div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Today's Production</p>
                  <p className="text-xl font-black text-slate-800">{totalMilkToday.toFixed(1)} L</p>
                </div>
              </div>
              <div className="h-[1px] bg-slate-200"></div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-2xl flex items-center justify-center text-xl">📦</div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Yield Avg.</p>
                  <p className="text-xl font-black text-slate-800 italic">8.4 L / Cow</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Center Main Col */}
        <div className="col-span-12 md:col-span-8 flex flex-col gap-6">
          <div className="flex justify-between items-center mb-2 px-2">
            <h2 className="text-2xl font-black text-white tracking-tight">Herd Overview</h2>
            <Button onClick={() => navigateTo('ADD_CATTLE')} className="h-10 px-6 text-sm">
              <Plus size={16} /> Add Cattle
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cattle.length === 0 ? (
               <GlassCard className="col-span-2 p-12 text-center border-dashed border-2 bg-transparent text-white/60">
                 <p className="text-lg font-bold mb-4 italic">No livestock profiles yet</p>
                 <Button variant="outline" onClick={() => navigateTo('ADD_CATTLE')}>Create First Profile</Button>
               </GlassCard>
            ) : (
              cattle.slice(0, 4).map((cow) => (
                <GlassCard 
                  key={cow.id} 
                  className="p-5 flex flex-col items-center text-center group cursor-pointer hover:bg-white transition-all hover:scale-[1.02]"
                  onClick={() => navigateTo('CATTLE_DETAIL', { cattle: cow })}
                >
                  <div className="relative mb-4">
                    <img 
                      src={cow.photoUri} 
                      alt={cow.name} 
                      className="w-24 h-24 rounded-full border-4 border-white shadow-xl object-cover"
                    />
                    <div className={cn(
                      "absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-white shadow-md",
                      cow.healthStatus === 'Healthy' ? 'bg-green-500' : 'bg-amber-500'
                    )} />
                  </div>
                  <h3 className="text-xl font-black text-slate-800 mb-1">{cow.name}</h3>
                  <p className="text-xs text-slate-500 font-bold mb-4 uppercase tracking-widest">{cow.breed} • {cow.age} yrs</p>
                  
                  <div className="w-full flex gap-3">
                    <div className="flex-1 bg-green-50 py-3 rounded-2xl border border-green-100 transition-colors group-hover:bg-green-600 group-hover:text-white">
                      <p className="text-[9px] font-black uppercase tracking-widest text-green-700 group-hover:text-white/80">Health</p>
                      <p className="text-sm font-black">{cow.healthStatus.split(' ')[0]}</p>
                    </div>
                    <div className="flex-1 bg-sky-50 py-3 rounded-2xl border border-sky-100 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                      <p className="text-[9px] font-black uppercase tracking-widest text-sky-700 group-hover:text-white/80">Yield</p>
                      <p className="text-sm font-black">18L / Day</p>
                    </div>
                  </div>
                </GlassCard>
              ))
            )}
          </div>
          
          {cattle.length > 4 && (
            <button 
              onClick={() => navigateTo('CATTLE_LIST')}
              className="text-white/80 font-black text-sm uppercase tracking-widest hover:text-white transition-colors text-center py-4 bg-white/10 rounded-3xl backdrop-blur-md"
            >
              See all livestock records ( {cattle.length} )
            </button>
          )}
        </div>
      </main>

      <BottomNav currentScreen="DASHBOARD" navigateTo={navigateTo} />
    </div>
  );
}
