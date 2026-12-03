import { prisma } from "@/lib/prisma";
import { getAvailableSlots } from "@/lib/queries/availability";

const MAX_UPCOMING_PER_PHONE = 3;

export async function validateBooking(
    booking: {
        serviceId: number;
        barberId: number;
        date: string;
        timeSlot: string;
        name: string;
        phone: string;
        email?: string;
        durationMin: number;
    },
    options: { isStaff?: boolean } = {},
) {

    if (!Number.isInteger(booking.serviceId) || !Number.isInteger(booking.barberId)) {
        return { ok: false as const, error: "Invalid request." };
    }

    const cleanName = booking.name.trim();
    const cleanPhone = booking.phone
        .trim()
        .replace(/[\s-]/g, "")
        .replace(/^(\+30|0030)/, "");
    const cleanEmail = booking.email?.trim().toLowerCase() || null;

    if (
        !booking.serviceId ||
        !booking.barberId ||
        !booking.date ||
        !booking.timeSlot ||
        !booking.durationMin ||
        !cleanName ||
        !cleanPhone
    ) {
        return { ok: false as const, error: "Missing required fields." };
    }

    if (cleanName.length > 100 || cleanPhone.length > 15) {
        return { ok: false as const, error: "Name or phone is too long." };
    }

    if (cleanEmail && cleanEmail.length > 100) {
        return { ok: false as const, error: "Email is too long." };
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false as const, error: "Invalid email." };
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(booking.date)) {
        return { ok: false as const, error: "Invalid date." };
    }

    if (!/^(69\d{8}|2\d{9})$/.test(cleanPhone)) {
        return { ok: false as const, error: "Invalid phone number." };
    }

    if (!/^\d{2}:\d{2}$/.test(booking.timeSlot)) {
        return { ok: false as const, error: "Invalid time." };
    }

    const service = await prisma.service.findUnique({
        where: { id: booking.serviceId },
    });
    if (!service || !service.active) {
        return { ok: false as const, error: "Service not available." };
    }

    const barber = await prisma.barber.findUnique({
        where: { id: booking.barberId },
    });
    if (!barber || !barber.active) {
        return { ok: false as const, error: "Barber not available." };
    }

    const slots = await getAvailableSlots(booking.barberId, booking.date, booking.durationMin);
    if (!slots.includes(booking.timeSlot)) {
        return { ok: false as const, error: "Slot no longer available." };
    }

    if (!options.isStaff) {
        const upcoming = await prisma.appointment.count({
            where: {
                customer: { phone: cleanPhone },
                status: { not: "CANCELLED" },
                date: { gte: new Date() },
            },
        });
        if (upcoming >= MAX_UPCOMING_PER_PHONE) {
            return {
                ok: false as const,
                error: "Too many upcoming bookings for this number.",
            };
        }
    }

    return {
        ok: true as const,
        data: {
            name: cleanName,
            phone: cleanPhone,
            email: cleanEmail,
            service,
            barber,
            durationMin: booking.durationMin,
        },
    };
}