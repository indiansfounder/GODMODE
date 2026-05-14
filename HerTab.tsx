'use client';
import { useState } from 'react';
import { AppState } from '@/lib/types';
import { getBusinessAdvice } from '@/lib/gemini';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };
export default function BuildTab({ state, setState }: Props) {
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const runAI = async () => { setLoading(true); try { setAdvice(await getBusinessAdvice(state.apiKey, state)); } catch(e) { setAdvice('AI failed. Check your API key and connection.'); } finally { setLoading(false); } };
  return <div className="space-y-6 px-5 py-6 safe-bottom">
    <div><h2 className="text-3xl font-black">Build</h2><p className="mt-2 text-xl text-white/35">Product Lab · finish them</p></div>
    {state.projects.map(p=><div key={p.id} className="glass-card p-6" style={{boxShadow:`inset 0 0 90px ${p.accent==='orange'?'rgba(255,136,0,.20)':p.accent==='cyan'?'rgba(0,204,255,.18)':'rgba(50,205,50,.16)'}`}}>
      <div className="flex justify-between gap-4"><div><h3 className="text-2xl font-black">{p.name}</h3><p className="mt-2 text-white/38">{p.desc}</p></div><div className="grid h-20 w-20 place-items-center rounded-full border-[12px] border-white/10 text-2xl font-black">{p.progress}</div></div>
      <p className="section-title mt-7">Progress</p><input className="mt-3 w-full accent-[#ff8800]" type="range" min="0" max="100" value={p.progress} onChange={e=>setState(s=>({...s,projects:s.projects.map(x=>x.id===p.id?{...x,progress:Number(e.target.value)}:x)}))}/>
      <p className="section-title mt-6">Current Sprint</p><input className="input-dark mt-3" value={p.sprint} onChange={e=>setState(s=>({...s,projects:s.projects.map(x=>x.id===p.id?{...x,sprint:e.target.value}:x)}))}/>
    </div>)}
    <button onClick={runAI} className="glass-card w-full p-5 text-left font-black text-[#00ccff] shadow-glowCyan">{loading?'Thinking...':'Ask Gemini for 72-hour strategy →'}</button>
    {advice && <div className="glass-card whitespace-pre-wrap p-5 leading-relaxed text-white/80">{advice}</div>}
  </div>;
}
