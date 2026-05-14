'use client';
import { AppState } from '@/lib/types';
import { rupee } from '@/lib/format';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };
const cellValue = (i:number) => i < 40 ? 500 : i < 80 ? 2000 : 5000;
export default function MoneyTab({ state, setState }: Props) {
  const saved = state.piggyCells.reduce((sum, on, i)=> sum + (on ? cellValue(i) : 0), 0);
  const pct = Math.min(100, Math.round(saved / 200000 * 100));
  const burn = state.burnItems.reduce((s,b)=>s+b.amount,0);
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div><h2 className="text-3xl font-black">Money</h2><p className="mt-2 text-xl text-white/35">₹2L piggy bank goal</p></div>
    <div className="glass-card p-6 shadow-glowOrange" style={{ background:'radial-gradient(circle at 95% 12%, rgba(247,197,47,.32), transparent 36%), rgba(18,18,24,.8)' }}>
      <div className="mb-4 flex items-center justify-between"><span className="section-title text-[#f7c52f]">★ Piggy Bank · ₹2L Goal</span><div className="text-3xl font-black text-[#f7c52f]">{pct}%</div></div>
      <div className="mb-6 text-5xl font-black text-[#f7c52f]">{rupee(saved)}</div>
      <div className="grid grid-cols-10 gap-2">
        {state.piggyCells.map((on,i)=><button key={i} onClick={()=>setState(s=>({...s,piggyCells:s.piggyCells.map((x,idx)=>idx===i?!x:x)}))} className={`aspect-square rounded-xl border text-[10px] font-black ${on?'border-[#f7c52f] bg-[#f7c52f]/18 text-[#f7c52f]':'border-white/10 bg-white/5 text-white/38'}`}>{cellValue(i)>=1000?`${cellValue(i)/1000}K`:cellValue(i)}</button>)}
      </div>
    </div>
    <div className="glass-card p-5"><div className="flex justify-between"><span className="section-title">Monthly Burn</span><span className="font-black text-red-400">{rupee(burn)}</span></div>{state.burnItems.map(b=><div key={b.id} className="mt-4 flex justify-between border-t border-white/10 pt-4"><span>{b.name}</span><b>{rupee(b.amount)}</b></div>)}</div>
  </div>;
}
