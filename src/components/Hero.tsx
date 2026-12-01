import { shop } from "@/config/shop.config"
import BookButton from "./BookButton";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center items-center px-6">
      <Reveal variant="zoom"><h1 className="text-5xl font-bold md:text-7xl uppercase">{shop.name}</h1></Reveal>
      <Reveal variant="right" delay={1.4}><h2 className="text-3xl font-semibold md:text-5xl mt-4">{shop.tagline}</h2></Reveal>
      <Reveal variant="left" delay={1.8}>
        <p className="text-md mt-4 max-w-2xl text-center">
          Το Barberholic, που δημιουργήθηκε το 2025 στην Κασσάνδρου στη Θεσσαλονίκη, έχει ως στόχο να προσφέρει σε κάθε πελάτη μια ξεχωριστή εμπειρία περιποίησης, με προσοχή στη λεπτομέρεια και έμφαση στην ποιότητα.
        </p>
      </Reveal>
      <BookButton />
    </section>
  );
}