import { Check } from "lucide-react";

/** A ticked line in a plan's list. */
export function Tick({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="pr-tick" aria-hidden="true">
        <Check size={13} strokeWidth={3} />
      </span>
      <span>{children}</span>
    </>
  );
}
