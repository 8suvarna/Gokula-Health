import React from 'react';
import { Home, List, BarChart2, User, Milk } from 'lucide-react';
import { Screen } from '../types';
import { cn } from '../lib/utils';

interface BottomNavProps {
  currentScreen: Screen;
  navigateTo: (screen: Screen) => void;
}

export default function BottomNav({ currentScreen, navigateTo }: BottomNavProps) {
  const items = [
    { id: 'DASHBOARD', icon: Home, label: 'Dashboard' },
    { id: 'CATTLE_LIST', icon: List, label: 'Cattle' },
    { id: 'MILK_HISTORY', icon: Milk, label: 'Diary' },
    { id: 'ANALYTICS', icon: BarChart2, label: 'Insights' },
    { id: 'PROFILE', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-6 pb-10 flex justify-center bg-white/10 backdrop-blur-3xl border-t border-white/20">
      <div className="max-w-4xl w-full flex justify-between items-center px-4">
        {items.map((item) => {
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id as Screen)}
              className={cn(
                "flex flex-col items-center gap-1.5 transition-all group",
                isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
              )}
            >
              <div className={cn(
                "w-11 h-11 rounded-2xl flex items-center justify-center transition-all shadow-lg",
                isActive ? "bg-green-600 text-white" : "bg-white/40 text-white"
              )}>
                <item.icon size={22} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-white">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
