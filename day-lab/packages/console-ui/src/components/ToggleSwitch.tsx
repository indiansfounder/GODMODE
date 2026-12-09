import clsx from "clsx";

type Props = {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  className?: string;
  disabled?: boolean;
};

/** Red bat lever toggle. Up = on. Accessible as a native switch. */
export function ToggleSwitch({ checked, onChange, label, className, disabled }: Props) {
  return (
    <div className={clsx("inline-flex flex-col items-center gap-2", className)}>
      <span className="silkscreen text-[10px]">On</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className="dl-toggle"
      >
        <span className="dl-toggle__nut" />
        <span className="dl-toggle__lever" />
      </button>
      <span className="silkscreen text-[10px]">Off</span>
    </div>
  );
}
