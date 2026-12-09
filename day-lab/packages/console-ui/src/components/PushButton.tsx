import type { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "green" | "red" | "amber";
  /** Glow from inside the cap, e.g. when the action is armed. */
  lit?: boolean;
  size?: number;
};

/** Domed arcade button with chrome bezel and physical press travel. */
export function PushButton({ variant = "green", lit, size, className, style, ...rest }: Props) {
  const scale = size ? size / 96 : undefined;
  return (
    <button
      type="button"
      data-variant={variant}
      data-lit={lit ? "true" : undefined}
      className={clsx("dl-button", className)}
      style={scale ? { ...style, zoom: scale } : style}
      {...rest}
    >
      <span className="dl-button__cap" />
    </button>
  );
}
