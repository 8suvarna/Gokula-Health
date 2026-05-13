import React, { useState, useEffect } from 'react';
import { GlassCard, Button } from '../components/UI';
import { db } from '../data/db';
import { MilkEntry, Cattle, Screen } from '../types';
import { ArrowLeft, Calendar, Milk, ArrowRight } from 'lucide-react';
import { formatDate } from '../lib/utils';
import BottomNav from '../components/BottomNav';

export default function MilkHistoryScreen({ navigateTo }: { navigateTo: (screen: Screen) => void }) {
  const [entries, setEntries] = useState<MilkEntry[]>([]);
  const [cattleMap, setCattleMap] = useState<Record<string, Cattle>>({});

  useEffect(() => {
    const allEntries = db.getMilkEntries();
    setEntries(allEntries.sort((a,b) => b.date.localeCompare(a.date)));
    
    const allCattle = db.getCattle();
    const map: Record<string, Cattle> = {};
    allCattle.forEach(c => map[c.id] = c);
    setCattleMap(map);
  }, []);

  return (
    <div className="flex-1 pb-32">
      <div className="p-6 pt-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigateTo('DASHBOARD')} className="p-2 bg-white/10 rounded-xl">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-3xl font-black">Milk Diary</h1>
        </div>
        <button 
          onClick={() => navigateTo('ADD_MILK')}
          className="p-3 bg-green-600 rounded-full shadow-lg"
        >
          <Milk size={24} />
        </button>
      </div>

      <div className="px-6 space-y-4">
        {entries.length === 0 ? (
          <div className="text-center py-20 text-white/40 italic">
            No production history found
          </div>
        ) : (
          entries.map((entry) => (
            <GlassCard key={entry.id} className="p-4 flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center border border-sky-100">
                  <Calendar size={24} className="text-sky-600" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900">{formatDate(entry.date)}</h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Cattle: <span className="text-slate-900 font-black">{cattleMap[entry.cattleId]?.name || 'Unknown'}</span>
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-black text-green-600 leading-none">{entry.totalMilk}L</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Yield</p>
                </div>
                <ArrowRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
              </div>
            </GlassCard>
          ))
        )}
      </div>

      <BottomNav currentScreen="ANALYTICS" navigateTo={navigateTo} />
    </div>
  );
}
