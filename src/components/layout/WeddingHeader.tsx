import { Link, NavLink } from "react-router-dom";
import { useContent } from "../../context/ContentProvider.tsx";
import { OfflineIndicator } from "../wedding/OfflineIndicator.tsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/programme", label: "Programme", end: false },
  { to: "/hymns", label: "Hymns", end: false },
  { to: "/details", label: "Details", end: false },
  { to: "/invitation", label: "Invitation", end: true },
];

export function WeddingHeader() {
  const { wedding } = useContent();
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ivory/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="relative flex h-14 w-full items-center justify-between px-4 md:px-8">
        <Link
          to="/"
          className="z-10 flex min-w-0 shrink-0 items-center gap-2.5 rounded-full"
          aria-label="MYCHOICE 2026 home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine font-serif text-sm tracking-wide text-ivory">
            {wedding.monogram}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-lg leading-none text-pine">
              {wedding.bride} & {wedding.groom}
            </span>
            <span className="block text-[11px] tracking-[0.16em] text-gold-deep uppercase">
              {wedding.event}
            </span>
          </span>
        </Link>
        <nav
          className="absolute left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap ${
                  isActive ? "bg-pine text-ivory" : "text-ink hover:bg-pine/8"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="z-10 shrink-0">
          <OfflineIndicator />
        </div>
      </div>
    </header>
  );
}
