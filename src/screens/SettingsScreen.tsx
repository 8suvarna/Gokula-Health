import React, { useState } from 'react';
import { GlassCard, Button, Input } from '../components/UI';
import { Screen, Farmer } from '../types';
import { ArrowLeft, User, Bell, Shield, Languages, Save } from 'lucide-react';
import { db } from '../data/db';

export default function SettingsScreen({ navigateTo, farmer }: { 
  navigateTo: (screen: Screen) => void;
  farmer: Farmer;
}) {
  const [formData, setFormData] = useState({
    name: farmer.name,
    phone: farmer.phone,
    email: farmer.email,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedFarmer = { ...farmer, ...formData };
    db.setCurrentFarmer(updatedFarmer);
    // In a real app we'd update the farmers list too
    const allFarmers = db.getFarmers();
    const updatedList = allFarmers.map(f => f.id === farmer.id ? updatedFarmer : f);
    localStorage.setItem('gokula_farmers', JSON.stringify(updatedList));
    
    alert('Settings saved successfully!');
  };

  return (
    <div className="flex-1 pb-10">
      <div className="p-6 pt-12 flex items-center gap-4">
        <button onClick={() => navigateTo('PROFILE')} className="p-2 bg-white/10 rounded-xl">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black text-white">Settings</h1>
      </div>

      <div className="px-6 space-y-6">
        <GlassCard className="p-8 bg-white/90">
          <div className="flex items-center gap-2 mb-6 text-green-600">
            <User size={20} />
            <h3 className="font-bold text-lg text-slate-800">Profile Settings</h3>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <Input 
              label="Full Name" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              icon={User}
            />
            <Input 
              label="Phone Number" 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              icon={Bell}
            />
            <Input 
              label="Email Address" 
              value={formData.email}
              type="email"
              disabled
              icon={Shield}
              className="opacity-50"
            />
            
            <Button type="submit" className="w-full mt-4">
              <Save size={18} />
              Save Changes
            </Button>
          </form>
        </GlassCard>

        {/* Preferences Section */}
        <div className="space-y-3">
          <GlassCard className="p-4 bg-white/90 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center text-sky-600">
                  <Languages size={20} />
               </div>
               <div>
                  <p className="font-bold text-slate-800">App Language</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">English (India)</p>
               </div>
            </div>
            <button className="text-sky-600 font-bold text-sm">Change</button>
          </GlassCard>

          <GlassCard className="p-4 bg-white/90 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                  <Bell size={20} />
               </div>
               <div>
                  <p className="font-bold text-slate-800">Notifications</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Reminders Enabled</p>
               </div>
            </div>
            <div className="w-12 h-6 bg-green-500 rounded-full relative">
               <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
