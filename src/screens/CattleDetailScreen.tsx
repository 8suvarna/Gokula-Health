import React, { useState, useEffect } from 'react';
import { GlassCard, Button } from '../components/UI';
import { db } from '../data/db';
import { Cattle, Screen, MilkEntry } from '../types';
import { ArrowLeft, Edit, Trash2, Milk, Calendar, Thermometer, Weight } from 'lucide-react';
import { formatDate } from '../lib/utils';

export default function CattleDetailScreen({ navigateTo, cattle }: { 
  navigateTo: (screen: Screen, data?: any) => void;
  cattle: Cattle;
}) {
  const [history, setHistory] = useState<MilkEntry[]>([]);

  useEffect(() => {
    setHistory(db.getMilkEntries().filter(e => e.cattleId === cattle.id));
  }, [cattle.id]);

  const handleDelete = () => {
    if (window.confirm('Delete this record?')) {
      db.deleteCattle(cattle.id);
      navigateTo('CATTLE_LIST');
    }
  };

  return (
    <div className="flex-1 pb-10">
      {/* Hero Image */}
      <div className="relative h-72">
        <img 
          src={cattle.photoUri} 
          alt={cattle.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        <div className="absolute top-12 left-6 right-6 flex items-center justify-between">
          <button onClick={() => navigateTo('CATTLE_LIST')} className="p-3 bg-black/50 backdrop-blur-md rounded-2xl text-white">
            <ArrowLeft size={24} />
          </button>
          <div className="flex gap-2">
            <button 
              onClick={() => navigateTo('EDIT_CATTLE', { cattle })}
              className="p-3 bg-sky-500/80 backdrop-blur-md rounded-2xl text-white"
            >
              <Edit size={24} />
            </button>
            <button 
              onClick={handleDelete}
              className="p-3 bg-red-500/80 backdrop-blur-md rounded-2xl text-white"
            >
              <Trash2 size={24} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-6">
          <h1 className="text-4xl font-black text-white mb-1">{cattle.name}</h1>
          <div className="flex gap-2">
             <span className="px-3 py-1 bg-green-600 rounded-full text-xs font-bold uppercase tracking-wider">
               {cattle.healthStatus}
             </span>
             <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">
               {cattle.breed}
             </span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6 -mt-4 relative z-20">
        <div className="grid grid-cols-3 gap-4">
          <GlassCard className="p-3 text-center">
            <Calendar className="w-5 h-5 mx-auto mb-1 text-sky-400" />
            <p className="text-[10px] text-white/40 font-bold uppercase">Age</p>
            <p className="font-black">{cattle.age} Yrs</p>
          </GlassCard>
          <GlassCard className="p-3 text-center">
            <Weight className="w-5 h-5 mx-auto mb-1 text-green-400" />
            <p className="text-[10px] text-white/40 font-bold uppercase">Weight</p>
            <p className="font-black">{cattle.weight} Kg</p>
          </GlassCard>
          <GlassCard className="p-3 text-center">
            <Thermometer className="w-5 h-5 mx-auto mb-1 text-red-400" />
            <p className="text-[10px] text-white/40 font-bold uppercase">Health</p>
            <p className="font-black truncate">{cattle.healthStatus.split(' ')[0]}</p>
          </GlassCard>
        </div>

        {/* Action Button */}
        <Button 
          variant="primary" 
          className="w-full py-4 h-auto flex gap-3 shadow-xl shadow-green-900/40"
          onClick={() => navigateTo('ADD_MILK', { cattle })}
        >
          <Milk size={24} />
          <div className="text-left">
            <p className="font-black leading-none">Log Milk Entry</p>
            <p className="text-xs text-white/70 font-medium">Record today's production</p>
          </div>
        </Button>

        {/* History */}
        <div>
          <h3 className="text-xl font-bold mb-4">Production History</h3>
          {history.length === 0 ? (
            <GlassCard className="p-10 text-center text-white/40 italic">
              No milk logs yet
            </GlassCard>
          ) : (
            <div className="space-y-3">
              {history.sort((a,b) => b.date.localeCompare(a.date)).slice(0, 5).map((entry) => (
                <GlassCard key={entry.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg">{formatDate(entry.date)}</p>
                    <p className="text-xs text-white/40">M: {entry.morningMilk}L • E: {entry.eveningMilk}L</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-green-400">{entry.totalMilk}L</p>
                    <p className="text-[10px] font-bold text-white/40 uppercase">Total</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
