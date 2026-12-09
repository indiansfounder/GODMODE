import clsx from "clsx";

const COLORS = {
  green: "var(--color-signal-green)",
  red: "var(--color-signal-red)",
  amber: "var(--color-signal-amber)",
} as const;

export function Led({
  on,
  color = "green",
  blink,
  className,
}: {
  on: boolean;
  color?: keyof typeof COLORS;
  blink?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      data-on={on}
      className={clsx("dl-led inline-block", blink && on && "animate-blink", className)}
      style={{ ["--led" as string]: COLORS[color] }}
    />
  );
}
