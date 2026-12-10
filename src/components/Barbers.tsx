import { fetchBarbers } from "@/lib/queries/barbers";
import Image from "next/image";
import Reveal from "./Reveal";

export default async function Barbers() {
  const barbers = await fetchBarbers();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 sm:py-20">
      <Reveal><h2 className="text-2xl font-bold">ΟΙ BARBERS ΜΑΣ</h2></Reveal>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
        {barbers.map((barber) => (
          <Reveal
            key={barber.id}
            className="min-w-0 rounded-lg border border-white/20 p-4 transition hover:border-primary sm:p-8"
          >
            <div className="flex flex-col items-center gap-4 sm:gap-6">
              {barber.photo ? (
                <Image
                  src={barber.photo}
                  alt={barber.name}
                  width={160}
                  height={160}
                  className="mx-auto h-32 w-32 rounded-full object-cover sm:h-40 sm:w-40"
                />
              ) : (
                <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-white/10 text-4xl font-bold text-primary sm:h-40 sm:w-40">
                  {barber.name[0]}
                </div>
              )}
              <h3 className="wrap-break-word text-xl font-semibold sm:text-2xl">{barber.name}</h3>
              <p className="text-white/60">{barber.role}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}