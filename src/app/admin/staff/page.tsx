import BookingsView from "@/components/admin/BookingsView";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import { resolveDay } from "@/lib/day";
import { Suspense } from "react";

export const instant = false;

export default async function StaffContent({
    searchParams,
}: {
    searchParams: Promise<{ date?: string }>;
}) {
    const current = await getCurrentBarber();
    if (!current) redirect("/login");

    const { date } = await searchParams;

    return ( 
        <Suspense fallback={<p>Loading</p>}>
            <BookingsView barberId={current.id} day={resolveDay(date)} />
        </Suspense>
    );
}