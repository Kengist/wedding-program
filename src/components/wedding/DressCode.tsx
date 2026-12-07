import { useContent } from "../../context/ContentProvider.tsx";

export function DressCode() {
  const { wedding } = useContent();
  return (
    <ul className="grid grid-cols-4 gap-2" aria-label="Dress code">
      {wedding.dressCode.map((colour) => (
        <li key={colour.name} className="text-center">
          <span
            className="mx-auto block h-9 w-full rounded-full border border-ink/10"
            style={{ backgroundColor: colour.hex }}
            aria-hidden="true"
          />
          <span className="mt-1.5 block text-[11px] font-medium leading-tight text-ink">
            {colour.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
