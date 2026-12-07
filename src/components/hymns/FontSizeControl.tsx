import { useFontScale } from "../../context/FontScale.tsx";

export function FontSizeControl() {
  const { decrease, increase, canDecrease, canIncrease, label } = useFontScale();

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Text size">
      <button
        type="button"
        onClick={decrease}
        disabled={!canDecrease}
        aria-label="Decrease text size"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-sm font-semibold disabled:opacity-40"
      >
        A−
      </button>
      <button
        type="button"
        onClick={increase}
        disabled={!canIncrease}
        aria-label="Increase text size"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-base font-semibold disabled:opacity-40"
      >
        A+
      </button>
      <span className="sr-only" aria-live="polite">
        {label}
      </span>
    </div>
  );
}
