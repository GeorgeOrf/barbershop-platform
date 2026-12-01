import { getBarbersDayBooking } from "@/lib/queries/appointments";
import DatePicker from "./DatePicker";
import CancelButton from "./CancelAppointment";
import isCompleted from "@/lib/appointment-status";

const TZ = "Europe/Athens";

export default async function BookingsView({
    barberId,
    day,
}: {
    barberId: number;
    day: string;
}) {
    const bookings = await getBarbersDayBooking(barberId, day);

   return (
    <div className="space-y-6">
        <DatePicker value={day} />
        {bookings.length === 0 ? (
            <p className="text-sm text-white/50">No bookings on this day.</p>
        ) : (
            <ul className="space-y-2">
                {bookings.map((b) => (
                    <li
                        key={b.id}
                        className="flex flex-col gap-3 rounded-lg border border-white/25 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                        <div>
                            <p className="text-xl font-bold">
                                {b.date.toLocaleTimeString("el-GR", {
                                    timeZone: TZ,
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </p>
                            <p className="font-medium">
                                {b.customer.name} ·{" "}
                                <a href={`tel:${b.customer.phone}`} className="underline">
                                    {b.customer.phone}
                                </a>
                            </p>
                            <p className="text-sm text-white/60">
                                {b.service.name}, {b.durationMin} min, {Number(b.price)}€
                            </p>
                        </div>

                        {isCompleted(b) ? (
                            <span className="text-sm uppercase tracking-widest text-white/50">
                                Completed
                            </span>
                        ) : (
                            <CancelButton appointmentId={b.id} />
                        )}
                    </li>
                ))}
            </ul>
        )}
    </div>
);
}