'use client';
import { motion } from 'framer-motion';
import { BarChart3, BriefcaseBusiness, Heart, Home, Landmark, Rocket, Settings, Wallet, Waves } from 'lucide-react';
import { TabKey } from '@/lib/types';

const tabs: { key: TabKey; Icon: any; color: string }[] = [
  { key: 'Today', Icon: Home, color: '#ff8800' },
  { key: 'Network', Icon: Waves, color: '#00ccff' },
  { key: 'Money', Icon: Wallet, color: '#f7c52f' },
  { key: 'Build', Icon: Rocket, color: '#a855f7' },
  { key: 'Body', Icon: Landmark, color: '#bfff00' },
  { key: 'Her', Icon: Heart, color: '#ff3aa7' },
  { key: 'Stats', Icon: BarChart3, color: '#32cd32' },
  { key: 'Settings', Icon: Settings, color: '#9ca3af' }
];

export function Header() {
  const now = new Date();
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/88 px-5 pb-5 pt-[calc(16px+env(safe-area-inset-top))] backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-black tracking-tight">GOD <span className="text-[#00ff8a]">MODE</span></h1>
          <p className="mt-1 text-[11px] font-black uppercase tracking-[.28em] text-white/38">{now.toLocaleDateString('en-IN',{weekday:'short',day:'2-digit',month:'short'})} · {now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 p-2"><Settings size={20} className="text-white/45" /></div>
      </div>
    </header>
  );
}

export function BottomNav({ active, setActive }: { active: TabKey; setActive: (t: TabKey) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/92 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-2xl">
      <div className="mx-auto grid max-w-[460px] grid-cols-8 px-2">
        {tabs.map(({ key, Icon, color }) => {
          const on = active === key;
          return (
            <button key={key} onClick={() => setActive(key)} className="relative flex flex-col items-center gap-1 py-1 text-[9px] font-black uppercase tracking-widest text-white/38 transition" style={{ color: on ? color : undefined }}>
              {on && <motion.div layoutId="navGlow" className="absolute top-0 h-11 w-11 rounded-2xl" style={{ background: `${color}22`, boxShadow: `0 0 28px ${color}55` }} />}
              <Icon size={22} className="relative" />
              <span className="relative truncate">{key}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
