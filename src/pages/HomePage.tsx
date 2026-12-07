import { WeddingFooter } from "../components/layout/WeddingFooter.tsx";
import { WelcomeHero } from "../components/wedding/WelcomeHero.tsx";
import { useContent } from "../context/ContentProvider.tsx";

export function HomePage() {
  const { wedding } = useContent();
  return (
    <>
      <WelcomeHero />
      <section className="mx-auto mt-8 max-w-lg text-center">
        <h2 className="font-serif text-3xl text-pine">A note for guests</h2>
        <p className="mt-3 leading-relaxed">{wedding.welcome}</p>
      </section>
      <WeddingFooter />
    </>
  );
}
