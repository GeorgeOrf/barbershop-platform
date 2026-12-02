"use server"
import { getCurrentBarber } from "../get-session"
import { prisma } from "../prisma"
import { revalidatePath } from "next/cache"
import { createBooking } from "./booking"
import isCompleted from "../appointment-status"
import { validateBooking } from "../booking-rules"
import { saveBooking } from "../booking-save"

export async function cancelAppointment(appointmentId: number) {

    if(!Number.isInteger(appointmentId)){
        return { ok: false, error: "Invalid appointment."}
    }

    const currentBarber = await getCurrentBarber();
    if(!currentBarber) {
        return {ok: false, error: "Couldn't find barber."}
    }

    const appointment = await prisma.appointment.findUnique({
        where: { id: appointmentId },
        select: { id: true, barberId: true, status: true, durationMin: true, date: true},
    });

    if(!appointment){
        return {ok: false, error: "Appointment doesn't exist."}
    }

    if(appointment.barberId !== currentBarber.id && currentBarber.role !== "OWNER"){
        return {ok: false, error: "Not allowed."}
    }

    if(isCompleted(appointment)) {
        return {ok: false, error: "Appointment is completed"};
    }

    if(appointment.status === "CANCELLED"){
        return {ok: true}
    }

    await prisma.appointment.update({
        where: { id: appointmentId },
        data: { status: "CANCELLED"}
    });

    revalidatePath("/admin", "layout");
    return {ok: true};
}

export async function createBookingAsStaff(serviceId: number, barberId: number, date: string, timeSlot: string, name: string, phone: string, email?: string, _honeyPot?: string) {

    const currentBarber = await getCurrentBarber();
    if (!currentBarber) {
        return { success: false as const, error: "Not logged in." };
    }

    const check = await validateBooking(
        { serviceId, barberId, date, timeSlot, name, phone, email },
        { isStaff: true },
    );
    if (!check.ok) {
        return { success: false as const, error: check.error };
    }

    const booking = await saveBooking({ barberId, date, timeSlot, data: check.data });

    if (booking.success) {
        revalidatePath("/admin", "layout");
    }

    return booking;
}