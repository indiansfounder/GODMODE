'use client';
import { AppState, Task } from '@/lib/types';
import Ring from '@/components/ui/Ring';
import { uid } from '@/lib/format';

type Props = { state: AppState; setState: (fn: (s: AppState) => AppState) => void };

export default function TodayTab({ state, setState }: Props) {
  const discipline = state.tasks.filter(t => t.lane === 'Discipline');
  const body = state.tasks.filter(t => t.lane === 'Body');
  const mind = state.tasks.filter(t => t.lane === 'Mind');
  const pct = (arr: Task[]) => arr.length ? Math.round(arr.filter(t => t.done).length / arr.length * 100) : 0;
  const addTask = () => {
    const text = prompt('Add a task');
    if (!text) return;
    setState(s => ({ ...s, tasks: [...s.tasks, { id: uid(), text, done: false, lane: 'Discipline' }] }));
  };
  return (
    <div className="space-y-6 px-5 py-6 safe-bottom">
      <div>
        <p className="text-lg text-white/35">Good morning, Deepak.</p>
        <h2 className="mt-4 text-3xl font-black">Thursday · 14 May</h2>
      </div>
      <div className="glass-card overflow-hidden p-5" style={{ background: 'radial-gradient(circle at 15% 18%, rgba(255,55,95,.65), transparent 32%), radial-gradient(circle at 82% 48%, rgba(166,255,0,.62), transparent 35%), radial-gradient(circle at 52% 35%, rgba(0,204,255,.35), transparent 24%), rgba(16,16,23,.82)' }}>
        <div className="mb-4 flex items-center justify-between"><span className="section-title">★ Activity Today</span><span className="text-white/40 text-sm font-bold">{pct(state.tasks)}%</span></div>
        <div className="grid grid-cols-3 gap-2">
          <Ring value={pct(body)} color="#bfff00" label="Body" />
          <Ring value={pct(discipline)} color="#ff3867" label="Discipline" />
          <Ring value={pct(mind)} color="#00f0ff" label="Mind" />
        </div>
      </div>
      <button onClick={() => { const text = prompt('Primary objective', state.primaryObjective); if (text) setState(s => ({ ...s, primaryObjective: text })); }} className="glass-card w-full p-6 text-left shadow-glowOrange" style={{ background: 'radial-gradient(circle at 100% 40%, rgba(255,136,0,.38), transparent 45%), rgba(18,18,24,.8)' }}>
        <div className="mb-5 text-[#ff8800] section-title">✦ The One Thing · Today</div>
        <div className="text-2xl font-black leading-tight">{state.primaryObjective}</div>
      </button>
      <div className="flex items-center justify-between"><h3 className="section-title">Command List</h3><button onClick={addTask} className="font-black text-[#00ff8a]">+ Task</button></div>
      <div className="space-y-3">
        {state.tasks.map(t => <button key={t.id} onClick={() => setState(s => ({ ...s, tasks: s.tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x) }))} className="glass-card flex w-full items-center gap-4 p-4 text-left active:scale-[.99]">
          <span className={`h-6 w-6 rounded-lg border ${t.done ? 'border-[#00ff8a] bg-[#00ff8a]' : 'border-white/20 bg-white/5'}`} />
          <span className={t.done ? 'text-white/35 line-through' : 'text-white'}>{t.text}</span>
          <span className="ml-auto tiny-label">{t.lane}</span>
        </button>)}
      </div>
    </div>
  );
}
