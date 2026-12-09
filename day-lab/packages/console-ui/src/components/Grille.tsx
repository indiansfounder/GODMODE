import clsx from "clsx";

export function Grille({ className }: { className?: string }) {
  return <div aria-hidden className={clsx("dl-grille", className)} />;
}
