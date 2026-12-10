import { prisma } from "../prisma";
import { cacheLife, cacheTag } from "next/cache";

export async function fetchHours() {
  "use cache";
  cacheTag("hours");
  cacheLife("hours");
  const openingHours = await prisma.openingHours.findMany();
  return openingHours;
}

export async function fetchDays() {
  "use cache";
  cacheTag("hours");
  cacheLife("hours");
  const workingDays = await prisma.openingHours.findMany({
    select: {
      dayOfWeek: true,
    },
  });
  return workingDays;
}