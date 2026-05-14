'use client';
import { AppState } from '@/lib/types';
import { fmtShort, rupee } from '@/lib/format';

type Props = { state: AppState };
export default function StatsTab({ state }: Props) {
  const taskPct = Math.round((state.tasks.filter(t=>t.done).length / Math.max(1,state.tasks.length))*100);
  const totalReach = state.accounts.reduce((s,a)=>s+a.followers,0);
  const dealPipe = state.deals.reduce((s,d)=>s+d.amount,0);
  const water = state.water.filter(Boolean).length;
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div><h2 className="text-3xl font-black">Stats</h2><p className="mt-2 text-xl text-white/35">Daily command intelligence</p></div>
    <div className="grid grid-cols-2 gap-4">
      {[['Tasks',`${taskPct}%`,'#ff8800'],['Reach',fmtShort(totalReach),'#00ccff'],['Pipeline',rupee(dealPipe),'#00ff8a'],['Water',`${water}/16`,'#00fff0']].map(([l,v,c])=><div key={l} className="glass-card p-5"><p className="tiny-label">{l}</p><b className="mt-3 block text-3xl" style={{color:c}}>{v}</b></div>)}
    </div>
    <div className="glass-card p-5"><p className="section-title">OS Readout</p><p className="mt-4 text-white/62">Your highest leverage loop is still: publish consistently, collect deal pipeline, and move Awaaz/Narad from idea to touchable demos. Use this app as a daily close-the-loop machine, not a storage drawer.</p></div>
  </div>;
}
