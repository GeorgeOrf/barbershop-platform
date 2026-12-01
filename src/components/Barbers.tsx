import { fetchBarbers } from "@/lib/queries/barbers";
import Image from "next/image";
import Reveal from "./Reveal";

export default async function Barbers() {

  const barbers = await fetchBarbers();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 text-center">
      <Reveal><h2 className="text-2xl font-bold">ΟΙ BARBERS ΜΑΣ</h2></Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {barbers.map((barber) => (
          <Reveal
            key={barber.id}
            className="rounded-lg border border-white/20 p-8 transition hover:border-primary"
          >
            <div className="flex flex-col justify-between px-20 gap-6 items-center">
              {barber.photo ? (
                <Image
                src={barber.photo}
                alt={barber.name}
                className="mx-auto h-40 w-40 rounded-full object-cover"/>
                ) : (
                  <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-white/10 text-4xl font-bold text-primary">{barber.name[0]}</div>
                )
              }
              <h3 className="text-2xl font-semibold">{barber.name}</h3>
              <p className="text-white/60">{barber.role}</p>
            </div>
          </Reveal>
        ))}
        </div>
    </div>
  );
}