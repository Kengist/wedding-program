import { Link } from "react-router-dom";
import { useContent } from "../context/ContentProvider.tsx";

export function InvitationPage() {
  const { wedding } = useContent();
  return (
    <article className="mx-auto max-w-lg">
      <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
        {wedding.event}
      </p>
      <h1 className="mt-1 font-serif text-4xl text-pine">Wedding invitation</h1>
      <p className="mt-3 leading-relaxed">
        {wedding.bride} and {wedding.groom}, {wedding.dateLabel}.
      </p>
      <img
        src="/invitation.jpg"
        alt="Wedding invitation for the solemnization of holy matrimony of Ada Echa and Iyke Afams, Wednesday 23rd December 2026."
        className="mt-6 w-full rounded-[2rem] border border-line"
        width={721}
        height={1024}
      />
      <Link
        to="/details"
        className="mt-6 inline-flex min-h-12 items-center rounded-full border border-pine px-5 text-sm font-semibold text-pine"
      >
        Wedding details
      </Link>
    </article>
  );
}
