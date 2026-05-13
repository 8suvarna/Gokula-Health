import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  [key: string]: any; // Allow other props like 'key'
}

export const GlassCard = ({ children, className, delay = 0, ...props }: GlassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={cn(
        "bg-white/80 backdrop-blur-xl border border-white/40 rounded-[32px] shadow-xl overflow-hidden",
        className
      )}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
};

export const ThemeBackground = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen w-full font-sans text-slate-800 overflow-x-hidden">
      {/* Background Gradient */}
      <div className="fixed inset-0 z-0 farm-gradient" />
      
      {/* Overlay */}
      <div className="fixed inset-0 z-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
};

export const Button = ({ 
  children, 
  className, 
  variant = 'primary',
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'danger' }) => {
  const variants = {
    primary: "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-900/20 rounded-full",
    secondary: "bg-sky-500 hover:bg-sky-600 text-white shadow-lg shadow-sky-900/20 rounded-full",
    outline: "bg-white/20 hover:bg-white/30 text-white border border-white/40 rounded-full backdrop-blur-md",
    danger: "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-900/20 rounded-full",
  };

  return (
    <button
      className={cn(
        "px-8 py-3 font-bold transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export const Input = ({ label, icon: Icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string, icon?: any }) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="text-xs font-bold uppercase tracking-wider ml-2 text-white/70">{label}</label>}
      <div className="relative">
        {Icon && <Icon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />}
        <input
          className={cn(
            "w-full bg-white border border-white/40 rounded-2xl px-5 py-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-green-500/20 transition-all shadow-sm",
            Icon && "pl-14"
          )}
          {...props}
        />
      </div>
    </div>
  );
};
