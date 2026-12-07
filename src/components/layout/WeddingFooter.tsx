import { useContent } from "../../context/ContentProvider.tsx";

export function WeddingFooter() {
  const { wedding } = useContent();
  return (
    <footer className="mx-auto mt-10 max-w-3xl px-4 pb-4 text-center text-sm text-muted">
      <p className="font-script text-3xl text-pine">with love</p>
      <p className="mt-1">
        {wedding.church}
        <span className="mx-1.5 text-gold">·</span>
        {wedding.event}
      </p>
    </footer>
  );
}
