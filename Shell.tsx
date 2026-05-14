'use client';
import { ChangeEvent } from 'react';
import { AppState } from '@/lib/types';
import { exportState } from '@/lib/storage';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };
export default function SettingsTab({ state, setState }: Props) {
  const importFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = () => { try { const parsed = JSON.parse(String(reader.result)); setState(s=>({...s,...parsed})); alert('Backup imported.'); } catch { alert('Invalid backup file.'); } };
    reader.readAsText(file);
  };
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div><h2 className="text-3xl font-black">Settings</h2><p className="mt-2 text-xl text-white/35">The Brain</p></div>
    <div className="glass-card p-5"><p className="section-title">Gemini 2.5 Flash API Key</p><input className="input-dark mt-4" type="password" placeholder="Paste API key" value={state.apiKey} onChange={e=>setState(s=>({...s,apiKey:e.target.value}))}/><p className="mt-3 text-sm text-white/35">Stored locally on this device only.</p></div>
    <div className="glass-card p-5"><p className="section-title">Privacy PIN</p><input className="input-dark mt-4" placeholder="Optional PIN" type="password" value={state.pin} onChange={e=>setState(s=>({...s,pin:e.target.value}))}/></div>
    <div className="grid grid-cols-2 gap-3"><button onClick={()=>exportState(state)} className="glass-card p-5 font-black text-[#00ff8a]">Export Backup</button><label className="glass-card grid place-items-center p-5 font-black text-[#00ccff]">Import<input type="file" accept="application/json" className="hidden" onChange={importFile}/></label></div>
    <button onClick={()=>{ if(confirm('Reset all local data?')) localStorage.clear(); location.reload(); }} className="glass-card w-full p-5 font-black text-red-400">Reset Local Data</button>
  </div>;
}
