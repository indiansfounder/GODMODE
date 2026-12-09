import type { HTMLAttributes } from "react";
import clsx from "clsx";

/** Outer molded plastic housing of the console. */
export function Chassis({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx("dl-chassis", className)} {...rest} />;
}

/** Brushed metal faceplate. Children render above the corner screws. */
export function Panel({
  className,
  screws = true,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { screws?: boolean }) {
  return (
    <div className={clsx("dl-panel", className)} {...rest}>
      {screws && (
        <>
          <Screw className="absolute left-2.5 top-2.5" angle={20} />
          <Screw className="absolute right-2.5 top-2.5" angle={70} />
          <Screw className="absolute bottom-2.5 left-2.5" angle={110} />
          <Screw className="absolute bottom-2.5 right-2.5" angle={45} />
        </>
      )}
      {children}
    </div>
  );
}

/** Phillips screw head. Vary the angle so screws don't look cloned. */
export function Screw({ className, angle = 35 }: { className?: string; angle?: number }) {
  return (
    <span
      aria-hidden
      className={clsx("dl-screw", className)}
      style={{ ["--screw-angle" as string]: `${angle}deg` }}
    />
  );
}
