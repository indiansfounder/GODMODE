'use client';
import { AppState } from '@/lib/types';
import { uid } from '@/lib/format';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };
export default function HerTab({ state, setState }: Props) {
  const addPromise = () => { const text = prompt('Promise to log'); if(!text) return; setState(s=>({...s,promises:[...s.promises,{id:uid(),text,kept:false,due:''}]})); };
  const addConflict = () => { const trigger = prompt('What happened?'); if(!trigger) return; const lesson = prompt('Lesson / post-mortem') || ''; setState(s=>({...s,conflicts:[...s.conflicts,{id:uid(),trigger,lesson,date:new Date().toLocaleDateString()}]})); };
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div className="text-center"><h2 className="text-2xl font-black text-white/20">— her name —</h2></div>
    <div className="grid grid-cols-3 gap-3"><div className="glass-card p-4"><p className="tiny-label">Open</p><b className="text-2xl text-[#f7c52f]">{state.promises.filter(p=>!p.kept).length}</b></div><div className="glass-card p-4"><p className="tiny-label">Kept</p><b className="text-2xl text-[#00ff8a]">{state.promises.filter(p=>p.kept).length}</b></div><div className="glass-card p-4"><p className="tiny-label">Conflicts</p><b className="text-2xl">{state.conflicts.length}</b></div></div>
    <div className="flex justify-between"><h3 className="section-title">Promises</h3><button onClick={addPromise} className="text-2xl font-black text-[#ff3aa7]">+</button></div>
    {state.promises.length===0 ? <div className="glass-card p-9 text-center italic text-white/35">Every promise logged. Every one kept.</div> : state.promises.map(p=><button key={p.id} onClick={()=>setState(s=>({...s,promises:s.promises.map(x=>x.id===p.id?{...x,kept:!x.kept}:x)}))} className="glass-card mb-3 flex w-full justify-between p-4 text-left"><span>{p.text}</span><b className={p.kept?'text-[#00ff8a]':'text-[#f7c52f]'}>{p.kept?'KEPT':'OPEN'}</b></button>)}
    <div className="flex justify-between"><h3 className="section-title">Conflict Post-Mortem</h3><button onClick={addConflict} className="text-2xl font-black text-[#a855f7]">+</button></div>
    {state.conflicts.length===0 ? <div className="glass-card p-9 text-center italic text-white/35">No post-mortems yet.</div> : state.conflicts.map(c=><div key={c.id} className="glass-card mb-3 p-4"><b>{c.trigger}</b><p className="mt-2 text-white/50">{c.lesson}</p><p className="tiny-label mt-3">{c.date}</p></div>)}
  </div>;
}
