import { prisma } from "../prisma";
import { cacheLife, cacheTag } from "next/cache";

export async function fetchBarbers() {
    "use cache";
    cacheTag("barbers");
    cacheLife("hours");
    const barbers = await prisma.barber.findMany({
        where: { active: true },
        select: { id: true, name: true, role: true, photo: true, },
        orderBy: { role: "asc" },
    });
    return barbers;
}

export async function getAllBarbers() {
    const allBarbers = await prisma.barber.findMany();
    return allBarbers;
}