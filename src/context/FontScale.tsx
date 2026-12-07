import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const KEY = "mychoice-2026-font";
const MIN = 0;
const MAX = 4;
const DEFAULT = 2;

type FontScaleValue = {
  step: number;
  label: string;
  decrease: () => void;
  increase: () => void;
  canDecrease: boolean;
  canIncrease: boolean;
};

const FontScaleContext = createContext<FontScaleValue | null>(null);

export function FontScaleProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw == null) return DEFAULT;
      const stored = Number(raw);
      if (Number.isInteger(stored) && stored >= MIN && stored <= MAX) return stored;
    } catch {
      /* Ignore storage failures. */
    }
    return DEFAULT;
  });

  useEffect(() => {
    document.documentElement.style.setProperty("--reading-step", String(step));
    try {
      localStorage.setItem(KEY, String(step));
    } catch {
      /* Ignore storage failures. */
    }
  }, [step]);

  const value = useMemo<FontScaleValue>(
    () => ({
      step,
      label: `Text size ${step + 1} of ${MAX + 1}`,
      decrease: () => setStep((current) => Math.max(MIN, current - 1)),
      increase: () => setStep((current) => Math.min(MAX, current + 1)),
      canDecrease: step > MIN,
      canIncrease: step < MAX,
    }),
    [step],
  );

  return <FontScaleContext.Provider value={value}>{children}</FontScaleContext.Provider>;
}

export function useFontScale() {
  const value = useContext(FontScaleContext);
  if (!value) throw new Error("useFontScale must be used within FontScaleProvider");
  return value;
}
