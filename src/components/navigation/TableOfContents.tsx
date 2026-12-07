import { Link } from "react-router-dom";
import { useContent } from "../../context/ContentProvider.tsx";

type TableOfContentsProps = {
  currentId?: string;
  onNavigate?: () => void;
};

export function TableOfContents({ currentId, onNavigate }: TableOfContentsProps) {
  const { programme, groups: programmeGroups } = useContent();
  return (
    <nav aria-label="Table of contents">
      {programmeGroups.map((group) => (
        <section key={group.id} className="mt-6 first:mt-0">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
            {group.label}
          </h2>
          <ol className="mt-2 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-cream">
            {programme
              .filter((section) => section.group === group.id)
              .map((section) => {
                const current = section.id === currentId;
                return (
                  <li key={section.id}>
                    <Link
                      to={`/programme/${section.id}`}
                      onClick={onNavigate}
                      aria-current={current ? "page" : undefined}
                      className={`flex min-h-14 items-center gap-3 px-3 py-3 ${
                        current ? "bg-pine text-ivory" : "hover:bg-pine/5"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-base ${
                          current ? "bg-ivory/15 text-ivory" : "bg-pine/10 text-pine"
                        }`}
                      >
                        {section.number}
                      </span>
                      <span className="min-w-0 text-left leading-snug">{section.title}</span>
                    </Link>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}
    </nav>
  );
}
