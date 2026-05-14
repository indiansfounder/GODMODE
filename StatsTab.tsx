'use client';
import { AppState } from '@/lib/types';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };
export default function BodyTab({ state, setState }: Props) {
  const waterL = (state.water.filter(Boolean).length * .25).toFixed(2);
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div><h2 className="text-3xl font-black">Body</h2><p className="mt-2 text-xl text-white/35">Thursday 14 May</p></div>
    <div className="glass-card grid grid-cols-2 gap-3 p-6"><div className="grid place-items-center"><div className="h-36 w-36 rounded-full border-[22px] border-white/10 shadow-glowCyan" /></div><div className="space-y-5"><div><p className="section-title"><span className="text-[#ff3867]">●</span> Calories</p><input className="mt-2 w-full bg-transparent text-4xl font-black outline-none" type="number" value={state.calories} onChange={e=>setState(s=>({...s,calories:Number(e.target.value)}))}/></div><div><p className="section-title"><span className="text-[#bfff00]">●</span> Protein</p><input className="mt-2 w-full bg-transparent text-4xl font-black outline-none" type="number" value={state.protein} onChange={e=>setState(s=>({...s,protein:Number(e.target.value)}))}/></div><div><p className="section-title"><span className="text-[#00fff0]">●</span> Water</p><b className="text-4xl">{waterL}L</b></div></div></div>
    <h3 className="section-title">Water · 250ML each</h3><div className="glass-card grid grid-cols-8 gap-3 p-5">{state.water.map((on,i)=><button key={i} onClick={()=>setState(s=>({...s,water:s.water.map((x,idx)=>idx===i?!x:x)}))} className={`aspect-square rounded-2xl border ${on?'border-[#00fff0] bg-cyan-400/20 shadow-glowCyan':'border-white/5 bg-white/5'}`}>💧</button>)}</div>
    <h3 className="section-title">Supplements</h3>{state.supplements.map(t=><button key={t.id} onClick={()=>setState(s=>({...s,supplements:s.supplements.map(x=>x.id===t.id?{...x,done:!x.done}:x)}))} className="glass-card mb-3 flex w-full justify-between p-4"><span>{t.text}</span><b className={t.done?'text-[#00ff8a]':'text-white/35'}>{t.done?'DONE':'OPEN'}</b></button>)}
  </div>;
}
