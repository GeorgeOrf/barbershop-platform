"use server" 
import { getAvailableSlots } from "@/lib/queries/availability";

export async function fetchFreeSlots(barberId: number, day: string, durationMin: number) {
    const freeSlots = await getAvailableSlots(barberId, day, durationMin);
    return freeSlots;
}