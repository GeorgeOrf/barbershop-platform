import { shop } from "@/config/shop.config"
import BookButton from "./BookButton";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] w-full items-center justify-center bg-[url('/images/hero-bg.jpg')] bg-cover bg-center text-white">
      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/80" />

      <div className="relative flex max-w-3xl flex-col items-center px-6 py-20 text-center">
        <Reveal variant="zoom">
          <h1 className="text-4xl font-black uppercase tracking-wider sm:text-5xl md:text-7xl">{shop.name}</h1>
        </Reveal>
        <div className="mt-6 h-1 w-16 bg-white" />
        <Reveal variant="right" delay={0.3}>
          <h2 className="mt-6 text-xl font-semibold md:text-3xl">{shop.tagline}</h2>
        </Reveal>
        <Reveal variant="left" delay={0.6}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Το Barberholic, που δημιουργήθηκε το 2025 στην Κασσάνδρου στη Θεσσαλονίκη, έχει ως στόχο να προσφέρει σε κάθε πελάτη μια ξεχωριστή εμπειρία περιποίησης, με προσοχή στη λεπτομέρεια και έμφαση στην ποιότητα.
          </p>
        </Reveal>
        <div className="mt-8">
          <BookButton />
        </div>
      </div>
    </section>
  );
}