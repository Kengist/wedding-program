import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home", end: true, icon: HomeIcon },
  { to: "/programme", label: "Programme", end: false, icon: BookIcon },
  { to: "/hymns", label: "Hymns", end: false, icon: MusicIcon },
  { to: "/details", label: "Details", end: false, icon: PinIcon },
];

export function BottomNavigation() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/96 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      aria-label="Mobile"
    >
      <ul className="grid grid-cols-4">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium ${
                  isActive ? "text-pine" : "text-muted"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon active={isActive} />
                  {item.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path
        d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"
        stroke="currentColor"
        strokeWidth={active ? 2 : 1.6}
      />
    </svg>
  );
}

function BookIcon({ active }: { active: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path
        d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5V5.5Z"
        stroke="currentColor"
        strokeWidth={active ? 2 : 1.6}
      />
      <path d="M5 18.5A2.5 2.5 0 0 1 7.5 16H19" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
    </svg>
  );
}

function MusicIcon({ active }: { active: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M9 18V6l11-2v12" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
      <circle cx="7" cy="18" r="2.5" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
      <circle cx="18" cy="16" r="2.5" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
    </svg>
  );
}

function PinIcon({ active }: { active: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path
        d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth={active ? 2 : 1.6}
      />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
    </svg>
  );
}
