import "server-only";
import { fromZonedTime } from "date-fns-tz";
import { prisma } from "./prisma";
import type { validateBooking } from "./booking-rules";

type ValidBooking = Extract<
  Awaited<ReturnType<typeof validateBooking>>,
  { ok: true }
>["data"];

export async function saveBooking(input: {
  barberId: number;
  date: string;
  timeSlot: string;
  data: ValidBooking;
}) {
  const { barberId, date, timeSlot, data } = input;

  const appointmentDate = fromZonedTime(`${date}T${timeSlot}:00`, "Europe/Athens");

  try {
    const appointment = await prisma.$transaction(async (tx) => {
      const customer = await tx.customer.upsert({
        where: { phone: data.phone },
        create: {
          name: data.name,
          phone: data.phone,
          email: data.email,
        },
        update: {},
      });

      return tx.appointment.create({
        data: {
          serviceId: data.service.id,
          customerId: customer.id,
          barberId,
          date: appointmentDate,
          durationMin: data.service.durationMin,
          price: data.service.price,
        },
      });
    });

    return { success: true as const, appointmentId: appointment.id };
  } catch (error) {
    if ((error as { code?: string }).code === "P2002") {
      return { success: false as const, error: "Slot no longer available" };
    }
    console.error("Error creating booking:", error);
    return { success: false as const, error: "Failed to create booking" };
  }
}