import clsx from "clsx";

/** Visual rotary knob. Interaction (drag/scroll to set minutes) lands in Phase 2. */
export function Knob({ angle = 0, className }: { angle?: number; className?: string }) {
  return (
    <div className={clsx("dl-knob", className)} style={{ transform: `rotate(${angle}deg)` }}>
      <div className="dl-knob__cap" />
      <div className="dl-knob__mark" />
    </div>
  );
}
