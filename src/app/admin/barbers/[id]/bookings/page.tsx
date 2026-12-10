
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import { resolveDay } from "@/lib/day";
import BookingsView from "@/components/admin/BookingsView";
import { prisma } from "@/lib/prisma";

async function BookingsContent({
    params,
    searchParams,
}: {
    params: Promise<{ id: string}>;
    searchParams: Promise< {date?: string}>;
}) {
    const { id } = await params;
    const barberId = Number(id);

    if (!Number.isInteger(barberId)) notFound();

    const current = await getCurrentBarber();
    if(!current) redirect("/login");

    if(current.role !== "OWNER" && current.id !== barberId){
        redirect("/admin");
    }

    const { date } = await searchParams;

    const barber = await prisma.barber.findUnique({
        where: { id: barberId },
        select: { name: true },
    });
    if(!barber) notFound();

    return (
        <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Viewing {barber.name} bookings.
            </p>
            <BookingsView barberId={barberId} day={resolveDay(date)} />
        </div>
    );
}

export default function BarberBookingsPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ date?: string }>;
}) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <BookingsContent params={params} searchParams={searchParams} />
        </Suspense>
    );
}