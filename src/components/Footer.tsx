import Image from "next/image";
import Link from "next/link";

const shop = {
  name: "Barberholic",
  tagline: "Κούρεμα με στυλ και χαρακτήρα.",
  phone: "2312 955 747",
  email: "barberholic.2025@gmail.com",
  address: "Κασσάνδρου 107, Θεσσαλονίκη",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
};

const developer = { name: "GEO", url: "https://orfanidiswebdev.gr" };

async function getYear() {
  "use cache"; 
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();

return (
    <footer className="relative overflow-hidden bg-black text-white">
      {/* Barber pole stripe */}
      <div className="h-2 w-full bg-[repeating-linear-gradient(-45deg,var(--color-primary)_0_12px,#fff_12px_24px)]" />

      {/* Faint glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-16 text-center sm:py-24">
        <div>
          <h2 className="text-[clamp(2.5rem,10vw,6rem)] font-black uppercase leading-none">
            {shop.name}
          </h2>
          <p className="mt-4 text-lg text-white/80">{shop.tagline}</p>
        </div>

        <address className="flex flex-col gap-3 text-lg font-bold not-italic sm:flex-row sm:gap-10">
          <a href={`tel:${shop.phone.replaceAll(" ", "")}`} className="hover:underline">
            {shop.phone}
          </a>
          <a href={`mailto:${shop.email}`} className="break-all hover:underline">
            {shop.email}
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {shop.address}
          </a>
        </address>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            { label: "Instagram", href: shop.instagram },
            { label: "Facebook", href: shop.facebook },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white px-6 py-3 font-bold uppercase transition-colors hover:bg-white hover:text-black"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <div className="relative flex flex-col items-center gap-2 border-t border-white/20 px-6 py-5 text-sm text-white/70 sm:flex-row sm:justify-between">
        <p className="flex gap-2 flex-col items-center text-center md:flex-row">
          © {year} {shop.name}. Με επιφύλαξη παντός δικαιώματος.
          <span className="hidden md:block">|</span>
          <Link href={"/terms"}>Terms</Link>
          <span className="hidden md:block">|</span>
          <Link href={"/terms"}>Privacy</Link>
        </p>

        <p>
          Developed by:{" "}
          <a
            href={developer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-white hover:underline"
          >
            {developer.name}
          </a>
        </p>
      </div>
    </footer>
  );
}