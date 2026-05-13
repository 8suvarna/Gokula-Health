import React, { useState, useEffect } from 'react';
import { GlassCard, Button, Input } from '../components/UI';
import { db } from '../data/db';
import { Cattle, Screen } from '../types';
import { Search, Plus, ArrowLeft, Filter, Trash2, Edit } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function CattleListScreen({ navigateTo }: { 
  navigateTo: (screen: Screen, data?: any) => void;
}) {
  const [cattle, setCattle] = useState<Cattle[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setCattle(db.getCattle());
  }, []);

  const filteredCattle = cattle.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.breed.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this cattle record?')) {
      db.deleteCattle(id);
      setCattle(db.getCattle());
    }
  };

  return (
    <div className="flex-1 pb-32">
      {/* Header */}
      <div className="p-6 pt-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigateTo('DASHBOARD')} className="p-2 bg-white/10 rounded-xl">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-3xl font-black">Cattle List</h1>
        </div>
        <button 
          onClick={() => navigateTo('ADD_CATTLE')}
          className="p-3 bg-green-600 rounded-full shadow-lg shadow-green-900/40"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Search */}
      <div className="px-6 mb-6">
        <div className="flex gap-2">
          <Input 
            placeholder="Search by name or breed..." 
            icon={Search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="p-4 bg-white/10 rounded-2xl border border-white/20">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="px-6 space-y-4">
        {filteredCattle.length === 0 ? (
          <div className="text-center py-20 opacity-40 italic">
            No cattle found
          </div>
        ) : (
          filteredCattle.map((cow) => (
            <GlassCard 
              key={cow.id} 
              className="p-4 flex items-center gap-4 group hover:bg-white/30 transition-all cursor-pointer"
              onClick={() => navigateTo('CATTLE_DETAIL', { cattle: cow })}
            >
              <div className="relative">
                <img 
                  src={cow.photoUri} 
                  alt={cow.name} 
                  className="w-20 h-20 rounded-2xl object-cover border border-white/20"
                />
                <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full border-2 border-black ${
                  cow.healthStatus === 'Healthy' ? 'bg-green-500' : 'bg-yellow-500'
                }`} />
              </div>
              
              <div className="flex-1">
                <h4 className="font-black text-xl leading-tight">{cow.name}</h4>
                <p className="text-white/50 text-sm">{cow.breed}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-white/10 rounded-full uppercase tracking-widest border border-white/10">
                    {cow.age} yrs
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-white/10 rounded-full uppercase tracking-widest border border-white/10">
                    {cow.gender}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateTo('EDIT_CATTLE', { cattle: cow });
                  }}
                  className="p-2 bg-sky-500/20 text-sky-400 rounded-lg hover:bg-sky-500/40"
                >
                  <Edit size={16} />
                </button>
                <button 
                  onClick={(e) => handleDelete(cow.id, e)}
                  className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/40"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </GlassCard>
          ))
        )}
      </div>

      <BottomNav currentScreen="CATTLE_LIST" navigateTo={navigateTo} />
    </div>
  );
}
