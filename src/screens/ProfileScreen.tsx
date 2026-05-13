import React from 'react';
import { GlassCard, Button } from '../components/UI';
import { Farmer, Screen } from '../types';
import { ArrowLeft, LogOut, Phone, Mail, Settings, Shield, HelpCircle, User } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function ProfileScreen({ farmer, onLogout, onBack, navigateTo }: { 
  farmer: Farmer; 
  onLogout: () => void;
  onBack: () => void;
  navigateTo: (screen: Screen) => void;
}) {
  return (
    <div className="flex-1 pb-32">
      <div className="p-6 pt-12 flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white/10 rounded-xl">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black text-white">My Profile</h1>
      </div>

      <div className="px-6 space-y-6">
        <GlassCard className="p-8 text-center bg-white/90">
          <div className="relative inline-block mb-4">
            <img 
              src={farmer.photoUri} 
              alt={farmer.name} 
              className="w-32 h-32 rounded-full border-4 border-white shadow-2xl object-cover"
            />
            <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-md" />
          </div>
          <h2 className="text-2xl font-black text-slate-800">{farmer.name}</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Head Farmer • Gokula Dairy</p>
        </GlassCard>

        <GlassCard className="p-0 overflow-hidden bg-white/90">
           <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center text-sky-600">
                  <Phone size={20} />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                   <p className="font-bold text-slate-800">{farmer.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                  <Mail size={20} />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
                   <p className="font-bold text-slate-800">{farmer.email}</p>
                </div>
              </div>
           </div>
        </GlassCard>

        <div className="space-y-3">
          <button 
            onClick={() => navigateTo('SETTINGS')}
            className="w-full p-4 bg-white/80 border border-white/40 rounded-2xl flex items-center justify-between hover:bg-white transition-all shadow-sm group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Settings size={20} />
              </div>
              <span className="font-bold text-slate-800">Settings</span>
            </div>
            <ArrowLeft className="rotate-180 w-4 h-4 text-slate-300 group-hover:text-green-500 transform group-hover:translate-x-1 transition-all" />
          </button>

          <button 
            onClick={() => navigateTo('PRIVACY_POLICY')}
            className="w-full p-4 bg-white/80 border border-white/40 rounded-2xl flex items-center justify-between hover:bg-white transition-all shadow-sm group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                <Shield size={20} />
              </div>
              <span className="font-bold text-slate-800">Privacy Policy</span>
            </div>
            <ArrowLeft className="rotate-180 w-4 h-4 text-slate-300 group-hover:text-sky-500 transform group-hover:translate-x-1 transition-all" />
          </button>

          <button 
            onClick={() => navigateTo('HELP_SUPPORT')}
            className="w-full p-4 bg-white/80 border border-white/40 rounded-2xl flex items-center justify-between hover:bg-white transition-all shadow-sm group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <HelpCircle size={20} />
              </div>
              <span className="font-bold text-slate-800">Help & Support</span>
            </div>
            <ArrowLeft className="rotate-180 w-4 h-4 text-slate-300 group-hover:text-amber-500 transform group-hover:translate-x-1 transition-all" />
          </button>
        </div>

        <Button variant="danger" className="w-full py-4 rounded-3xl" onClick={onLogout}>
          <LogOut size={20} />
          Sign Out
        </Button>
      </div>

      <BottomNav currentScreen="PROFILE" navigateTo={navigateTo} />
    </div>
  );
}
