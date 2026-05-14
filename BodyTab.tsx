'use client';
import { AppState } from '@/lib/types';
import { rupee, uid } from '@/lib/format';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };
export default function DealsTab({ state, setState }: Props) {
  const paid = state.deals.filter(d=>d.stage==='Paid').reduce((s,d)=>s+d.amount,0);
  const pipeline = state.deals.filter(d=>d.stage!=='Paid').reduce((s,d)=>s+d.amount,0);
  const add = () => {
    const brand = prompt('Brand name'); if(!brand) return;
    const amount = Number(prompt('Amount', '50000') || '0');
    setState(s=>({...s,deals:[...s.deals,{id:uid(),brand,amount,stage:'Pipeline',note:''}]}));
  };
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div><h2 className="text-3xl font-black">Deals</h2><p className="mt-2 text-xl text-white/35">Brand pipeline · monthly</p></div>
    <div className="glass-card p-6 shadow-glowLime"><div className="flex justify-between"><div><p className="section-title">Paid This Month</p><p className="mt-4 text-4xl font-black text-[#00ff8a]">{rupee(paid)}</p></div><span className="text-2xl font-black text-[#00ff8a]">↗ Live</span></div><div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-5"><div><p className="tiny-label">Pipeline</p><b>{rupee(pipeline)}</b></div><div><p className="tiny-label">Open</p><b>{state.deals.filter(d=>d.stage==='Open').length}</b></div><div><p className="tiny-label">Overdue</p><b>{state.deals.filter(d=>d.stage==='Overdue').length}</b></div></div></div>
    <div className="flex justify-between"><h3 className="section-title">Active Pipeline</h3><button onClick={add} className="font-black text-[#00ff8a]">+ Deal</button></div>
    {state.deals.length===0 ? <div className="glass-card p-10 text-center text-xl italic text-white/35">No deals yet. Start your first.</div> : <div className="space-y-3">{state.deals.map(d=><button key={d.id} onClick={()=>setState(s=>({...s,deals:s.deals.map(x=>x.id===d.id?{...x,stage:x.stage==='Pipeline'?'Open':x.stage==='Open'?'Paid':'Pipeline'}:x)}))} className="glass-card flex w-full justify-between p-5 text-left"><div><b>{d.brand}</b><p className="tiny-label mt-2">{d.stage}</p></div><b className="text-[#00ff8a]">{rupee(d.amount)}</b></button>)}</div>}
  </div>;
}
