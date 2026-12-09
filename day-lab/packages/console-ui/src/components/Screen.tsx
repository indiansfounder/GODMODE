import type { HTMLAttributes } from "react";
import clsx from "clsx";

/** Recessed CRT/LCD with bezel, scanlines and glass glare. */
export function Screen({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx("dl-screen", className)} {...rest}>
      <div className="dl-screen__glass">
        <div className="dl-screen__content">{children}</div>
      </div>
    </div>
  );
}

/**
 * Seven segment readout. Unlit segments ("8" for every digit) sit behind
 * the lit value, like a real LCD.
 */
export function SegmentDisplay({ value, className }: { value: string; className?: string }) {
  const ghost = value.replace(/[0-9]/g, "8");
  return (
    <span className={clsx("dl-seg", className)} role="timer" aria-label={value}>
      <span className="dl-seg__ghost" aria-hidden>
        {ghost}
      </span>
      <span className="dl-seg__lit" aria-hidden>
        {value}
      </span>
    </span>
  );
}
