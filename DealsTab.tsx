'use client';
import { AppState } from '@/lib/types';
import { fmtShort } from '@/lib/format';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };
export default function NetworkTab({ state, setState }: Props) {
  const total = state.accounts.reduce((s, a) => s + a.followers, 0);
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div><h2 className="text-3xl font-black">Network</h2><p className="mt-2 text-xl text-white/35">{state.accounts.length} properties · {fmtShort(total)} total reach</p></div>
    <div className="glass-card p-6 shadow-glowCyan"><div className="flex items-center justify-between"><div><p className="section-title">Combined Following</p><p className="mt-4 text-4xl font-black">{fmtShort(total)}</p></div><span className="rounded-full bg-cyan-400/10 px-5 py-3 font-black text-cyan-300">LIVE</span></div></div>
    <div className="grid grid-cols-2 gap-4">
      {state.accounts.map(a => <button key={a.id} onClick={() => { const n = prompt(`Followers for ${a.handle}`, String(a.followers)); if(n) setState(s=>({...s, accounts:s.accounts.map(x=>x.id===a.id?{...x, followers: Number(n)||x.followers, posted:true, lastPost:'Today'}:x)})); }} className="glass-card min-h-40 p-5 text-left active:scale-[.98]" style={{ boxShadow: `inset 0 0 60px ${a.color}14` }}>
        <div className="mb-8 flex justify-between"><span className="h-3 w-3 rounded-full" style={{ background:a.color, boxShadow:`0 0 18px ${a.color}` }} /><span className="rounded-full bg-white/5 px-3 py-1 text-xs font-black">↗ POSTED</span></div>
        <h3 className="text-lg font-black" style={{color:a.color}}>{a.handle}</h3><p className="mt-4 text-3xl font-black">{fmtShort(a.followers)}</p><p className="mt-5 tiny-label">{a.lastPost}</p>
      </button>)}
    </div>
  </div>;
}
