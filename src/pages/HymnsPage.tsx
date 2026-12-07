import { Link, useParams } from "react-router-dom";
import { HymnReader } from "../components/hymns/HymnReader.tsx";
import { useContent } from "../context/ContentProvider.tsx";

export function HymnsPage() {
  const { hymnId } = useParams();
  const { hymns, getHymn } = useContent();
  const hymn = getHymn(hymnId);

  if (!hymnId) {
    return (
      <>
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
          For the service
        </p>
        <h1 className="mt-1 font-serif text-4xl text-pine">Hymns</h1>
        <p className="mt-3 leading-relaxed">
          Open a hymn for larger text, verse numbers and the chorus set apart. You can change the
          text size while you sing.
        </p>
        <ol className="mt-6 space-y-3">
          {hymns.map((item, index) => (
            <li key={item.id}>
              <Link
                to={`/hymns/${item.id}`}
                className="flex min-h-16 items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3"
              >
                <span className="font-serif text-2xl text-pine">{index + 1}</span>
                <span>
                  <span className="block font-serif text-xl leading-tight">{item.title}</span>
                  {item.subtitle ? (
                    <span className="block text-sm text-muted">{item.subtitle}</span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </>
    );
  }

  if (!hymn) {
    return (
      <>
        <h1 className="font-serif text-4xl text-pine">Hymn not found</h1>
        <p className="mt-3">That hymn is not in this programme.</p>
        <Link
          to="/hymns"
          className="mt-4 inline-flex min-h-12 items-center rounded-full bg-pine px-5 text-sm font-semibold text-ivory"
        >
          All hymns
        </Link>
      </>
    );
  }

  return <HymnReader hymn={hymn} />;
}
