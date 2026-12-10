import { prisma } from "../prisma";
import { cacheLife, cacheTag } from "next/cache";

export async function fetchUpcomingClosedDays() {
  "use cache";
  cacheTag("closed-days");
  cacheLife("hours");

  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Athens" });

  return prisma.closedDay.findMany({
    where: {
      OR: [
        { endDate: { gte: today } },
        { endDate: null, startDate: { gte: today } },
      ],
    },
    select: { id: true, startDate: true, endDate: true, barberId: true, barber: { select: { name: true } } },
    orderBy: { startDate: "asc" },
  });
}