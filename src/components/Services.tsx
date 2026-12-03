import { fetchServices } from "@/lib/queries/services";
import Reveal from "./Reveal";

export default async function Services() {

  const services = await fetchServices();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 text-center">
      <Reveal><h2 className="text-2xl font-bold">ΟΙ ΥΠΗΡΕΣΙΕΣ ΜΑΣ</h2></Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-2 bg-black p-6 rounded-lg text-white">
        {services.map((service) => (
          <Reveal delay={0.4}
          key={service.id}
          className="rounded-lg border border-white/20 p-8 transition hover:border-primary text-left">
            <div className="flex items-baseline justify-between gap-8">
              <h3 className="text-xl font-semibold">{service.name}</h3>
              <span className="text-xl font-bold text-primary">{service.price.toString()}</span>
            </div>
            {service.description && (
              <p className="mt-2 text-white/70">{service.description}</p>
            )}
            <p className="mt-4 text-sm text-white/50 text-left">{service.durationMin} λεπτά</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}