import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import Link from "next/link";
import { fetchHours } from "@/lib/queries/hours";
import EditHoursForm from "@/components/admin/EditHoursForm";
import { fetchUpcomingClosedDays } from "@/lib/queries/closedDays";
import DeleteClosedDay from "@/components/admin/DeleteClosedDay";

const dayNames = [
    "Δευτέρα",
    "Τρίτη",
    "Τετάρτη",
    "Πέμπτη",
    "Παρασκευή",
    "Σάββατο",
    "Κυριακή",
];

async function ScheduleContent() {
    const current = await getCurrentBarber();

    if (!current) redirect("/login");
    if (current.role !== "OWNER") redirect("/admin");

    const hours = await fetchHours();

return (
    <ul className="space-y-2">
        {hours
            .sort((a, b) => a.dayOfWeek - b.dayOfWeek)
            .map((h) => (
                <li
                    key={h.id}
                    className="flex flex-col gap-2 rounded-lg border border-white/25 bg-white/5 p-4 sm:flex-row sm:items-center sm:gap-6"
                >
                    <span className="font-semibold sm:w-32">{dayNames[h.dayOfWeek - 1]}</span>
                    <EditHoursForm
                        hours={{
                            id: h.id,
                            dayOfWeek: h.dayOfWeek,
                            open: h.open,
                            close: h.close,
                        }}
                    />
                </li>
            ))}
    </ul>
);
}

async function DaysOffContent() {
    const current = await getCurrentBarber();

    if (!current) redirect("/login");
    if (current.role !== "OWNER") redirect("/admin");

    const days = await fetchUpcomingClosedDays();

return (
    <>
        {days.length === 0 ? (
            <p className="text-sm text-white/50">No upcoming closed days.</p>
        ) : (
            <ul className="space-y-2">
                {days.map((d) => (
                    <li
                        key={d.id}
                        className="flex flex-col gap-3 rounded-lg border border-white/25 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                        <div>
                            <p className="font-semibold">
                                {d.endDate ? `${d.startDate} - ${d.endDate}` : d.startDate}
                            </p>
                            <p className="text-sm text-white/60">
                                {d.barberId ? `${d.barber?.name} is off` : "Whole shop closed"}
                            </p>
                        </div>
                        <DeleteClosedDay closedDayId={d.id} />
                    </li>
                ))}
            </ul>
        )}
    </>
);
}

export default function HoursPage() {
    return (
        <div className="space-y-12">
            <section className="space-y-4">
                <h1 className="text-2xl font-bold uppercase tracking-widest">Opening hours</h1>
                <Suspense fallback={<p>Loading...</p>}>
                    <ScheduleContent />
                </Suspense>
            </section>

            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-2xl font-bold uppercase tracking-widest">Days off</h2>
                    <Link
                        href="/admin/schedule/closed-days/new"
                        className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/80"
                    >
                        + Close days
                    </Link>
                </div>
                <Suspense fallback={<p>Loading...</p>}>
                    <DaysOffContent />
                </Suspense>
            </section>
        </div>
    );
}