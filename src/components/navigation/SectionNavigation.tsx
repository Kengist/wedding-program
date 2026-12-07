import { Link } from "react-router-dom";

type Destination = {
  to: string;
  label: string;
  name: string;
};

type SectionNavigationProps = {
  prev?: Destination;
  next?: Destination;
  center: Destination;
};

export function SectionNavigation({ prev, next, center }: SectionNavigationProps) {
  return (
    <div className="fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-30 border-t border-line bg-ivory/96 backdrop-blur-md md:bottom-0">
      <div className="mx-auto grid max-w-3xl grid-cols-[1fr_auto_1fr] items-stretch">
        {prev ? (
          <Link
            to={prev.to}
            aria-label={`${prev.label}: ${prev.name}`}
            className="flex min-h-14 items-center gap-2 px-4 text-sm font-semibold text-pine"
          >
            <span aria-hidden="true">‹</span>
            <span>
              <span className="block text-[11px] font-medium tracking-wide text-muted uppercase">
                {prev.label}
              </span>
              <span className="block max-w-28 truncate">{prev.name}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        <Link
          to={center.to}
          className="flex min-h-14 items-center justify-center border-x border-line px-4 text-sm font-semibold text-ink"
        >
          {center.label}
        </Link>
        {next ? (
          <Link
            to={next.to}
            aria-label={`${next.label}: ${next.name}`}
            className="flex min-h-14 items-center justify-end gap-2 px-4 text-right text-sm font-semibold text-pine"
          >
            <span>
              <span className="block text-[11px] font-medium tracking-wide text-muted uppercase">
                {next.label}
              </span>
              <span className="block max-w-28 truncate">{next.name}</span>
            </span>
            <span aria-hidden="true">›</span>
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
