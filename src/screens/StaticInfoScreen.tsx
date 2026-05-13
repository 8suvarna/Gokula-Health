import React from 'react';
import { GlassCard } from '../components/UI';
import { Screen } from '../types';
import { ArrowLeft, Shield, HelpCircle, FileText, ChevronRight } from 'lucide-react';

export default function StaticInfoScreen({ type, navigateTo }: { 
  type: 'PRIVACY' | 'HELP';
  navigateTo: (screen: Screen) => void;
}) {
  const isPrivacy = type === 'PRIVACY';
  const title = isPrivacy ? 'Privacy Policy' : 'Help & Support';
  const Icon = isPrivacy ? Shield : HelpCircle;

  return (
    <div className="flex-1 pb-10">
      <div className="p-6 pt-12 flex items-center gap-4">
        <button onClick={() => navigateTo('PROFILE')} className="p-2 bg-white/10 rounded-xl">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black text-white">{title}</h1>
      </div>

      <div className="px-6 space-y-6">
        <GlassCard className="p-8 bg-white/90">
          <div className="flex items-center gap-3 mb-6 text-green-600">
            <Icon size={24} />
            <h3 className="font-bold text-xl text-slate-800">
              {isPrivacy ? 'Your Data is Safe' : 'How can we help?'}
            </h3>
          </div>

          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            {isPrivacy ? (
              <>
                <p>Welcome to Gokula-Health. Your privacy is paramount to us. We collect minimal data to ensure your cattle tracking experience is seamless.</p>
                <h4 className="font-bold text-slate-800 mt-4 underline decoration-green-300">1. Data Storage</h4>
                <p>All your cattle records, milk production logs, and reminders are stored locally on your device or in our secure cloud (if enabled).</p>
                <h4 className="font-bold text-slate-800 mt-4 underline decoration-green-300">2. Usage</h4>
                <p>We use your data solely to provide you with insights and analytics for your farm. We never sell your personal information to third parties.</p>
                <h4 className="font-bold text-slate-800 mt-4 underline decoration-green-300">3. Security</h4>
                <p>We implement industry-standard encryption to protect your farmer profile and livestock data from unauthorized access.</p>
              </>
            ) : (
              <>
                <p>Need assistance with tracking your herd or understanding analytics? Our support team is here for you.</p>
                <div className="space-y-3 mt-6">
                  {['Getting Started Guide', 'Adding Cattle Profiles', 'Managing Milk Logs', 'Troubleshooting Sync'].map((item) => (
                    <button key={item} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between group hover:bg-slate-100 transition-all">
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-slate-400" />
                        <span className="font-bold text-slate-700">{item}</span>
                      </div>
                      <ChevronRight size={16} className="text-slate-300 group-hover:text-green-500 transform group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
                <div className="mt-8 p-6 bg-green-50 rounded-3xl border border-green-100 text-center">
                  <p className="font-bold text-green-800 mb-1">Contact Support</p>
                  <p className="text-xs text-green-600">Email: support@gokula-health.com</p>
                </div>
              </>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
