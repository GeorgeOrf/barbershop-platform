import { prisma } from "../prisma";
import { cacheLife, cacheTag } from "next/cache";

export async function fetchServices() {
  "use cache";
  cacheTag("services");
  cacheLife("hours");

  const services = await prisma.service.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  });

  return services.map((s) => ({
    ...s,
    price: s.price.toString(),
  }));
}