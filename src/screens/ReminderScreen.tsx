import React, { useState, useEffect } from 'react';
import { GlassCard, Button, Input } from '../components/UI';
import { db } from '../data/db';
import { Reminder } from '../types';
import { ArrowLeft, Calendar, Clock, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ReminderScreen({ onBack }: { onBack: () => void }) {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '08:00',
    notes: '',
    type: 'Vaccination' as const
  });

  const commonVaccines = [
    'FMD (Foot & Mouth Disease)',
    'Brucellosis',
    'Anthrax',
    'Black Quarter',
    'Haemorrhagic Septicaemia',
    'Theileriosis'
  ];

  useEffect(() => {
    setReminders(db.getReminders());
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    db.addReminder({ ...newReminder, isCompleted: false });
    setReminders(db.getReminders());
    setNewReminder({
      title: '',
      date: new Date().toISOString().split('T')[0],
      time: '08:00',
      notes: '',
      type: 'Vaccination'
    });
    setShowAdd(false);
  };

  const toggleReminder = (id: string) => {
    db.toggleReminder(id);
    setReminders(db.getReminders());
  };

  const deleteReminder = (id: string) => {
    db.deleteReminder(id);
    setReminders(db.getReminders());
  };

  return (
    <div className="flex-1 pb-10">
      <div className="p-6 pt-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 bg-white/10 rounded-xl">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-3xl font-black text-white">Reminders</h1>
        </div>
        {!showAdd && (
          <button 
            onClick={() => setShowAdd(true)}
            className="p-3 bg-green-600 rounded-full shadow-lg text-white"
          >
            <Plus size={24} />
          </button>
        )}
      </div>

      <div className="px-6 space-y-4">
        {showAdd && (
          <GlassCard className="p-8 mb-6 bg-white/95">
            <h3 className="text-2xl font-black mb-6 text-slate-800">Schedule Vaccination</h3>
            <form onSubmit={handleAdd} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider ml-2 text-slate-500">Vaccine Type</label>
                <div className="relative">
                   <select 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 focus:outline-none focus:ring-4 focus:ring-green-500/10 transition-all appearance-none"
                      value={newReminder.title}
                      onChange={(e) => setNewReminder({...newReminder, title: e.target.value})}
                      required
                    >
                      <option value="">Select Vaccine...</option>
                      {commonVaccines.map(v => <option key={v} value={v}>{v}</option>)}
                      <option value="Other">Other (Type in notes)</option>
                    </select>
                    {newReminder.title === 'Other' && (
                       <div className="mt-3">
                          <Input 
                            placeholder="Specify Vaccine Name" 
                            onChange={(e) => setNewReminder({...newReminder, title: e.target.value})}
                          />
                       </div>
                    )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input 
                  label="Date" 
                  type="date" 
                  value={newReminder.date}
                  onChange={(e) => setNewReminder({...newReminder, date: e.target.value})}
                  required
                />
                <Input 
                  label="Time" 
                  type="time" 
                  value={newReminder.time}
                  onChange={(e) => setNewReminder({...newReminder, time: e.target.value})}
                  required
                />
              </div>
              <Input 
                label="Extra Notes" 
                placeholder="Dose number, doctor, etc." 
                value={newReminder.notes}
                onChange={(e) => setNewReminder({...newReminder, notes: e.target.value})}
              />
              <div className="flex gap-3 pt-2">
                <Button type="button" variant="outline" className="flex-1 !text-slate-500 border-slate-200" onClick={() => setShowAdd(false)}>Cancel</Button>
                <Button type="submit" className="flex-[2]">Schedule</Button>
              </div>
            </form>
          </GlassCard>
        )}

        {reminders.length === 0 ? (
          <div className="text-center py-20 text-white/40 italic">
            No reminders scheduled
          </div>
        ) : (
          reminders.sort((a,b) => a.date.localeCompare(b.date)).map((r) => (
            <GlassCard 
              key={r.id} 
              className={`p-5 flex items-start gap-4 transition-all bg-white/90 ${r.isCompleted ? 'opacity-50' : 'hover:scale-[1.01]'}`}
            >
              <button 
                onClick={() => toggleReminder(r.id)} 
                className={cn(
                  "mt-1 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all",
                  r.isCompleted ? "bg-green-500 border-green-500 text-white" : "border-slate-200 text-transparent"
                )}
              >
                <CheckCircle2 size={16} />
              </button>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 bg-green-100 text-[9px] font-black uppercase text-green-700 rounded-md tracking-widest">
                    {r.type || 'Vaccination'}
                  </span>
                </div>
                <h4 className={`text-lg font-black text-slate-800 leading-tight ${r.isCompleted ? 'line-through text-slate-400' : ''}`}>
                  {r.title}
                </h4>
                <div className="flex items-center gap-4 mt-2 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1.5"><Calendar size={14} className="text-sky-500" /> {r.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} className="text-amber-500" /> {r.time}</span>
                </div>
                {r.notes && <p className="mt-3 text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl italic border border-slate-100">"{r.notes}"</p>}
              </div>

              <button 
                onClick={() => deleteReminder(r.id)}
                className="p-2 text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
}
