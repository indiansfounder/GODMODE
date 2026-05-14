'use client';

export default function Ring({ value, color, label }: { value: number; color: string; label: string }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r={r} stroke="rgba(255,255,255,.08)" strokeWidth="10" fill="none" />
        <circle cx="48" cy="48" r={r} stroke={color} strokeWidth="10" fill="none" strokeDasharray={c} strokeDashoffset={c - c * value / 100} strokeLinecap="round" transform="rotate(-90 48 48)" />
        <text x="48" y="52" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">{Math.round(value)}%</text>
      </svg>
      <span className="tiny-label">{label}</span>
    </div>
  );
}
