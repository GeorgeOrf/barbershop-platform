import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import CreateBarberForm from "@/components/admin/CreateBarberForm";

async function NewBarberContent() {
    const current = await getCurrentBarber();

    if(!current) redirect("/login");
    if(current.role !== "OWNER") redirect("/admin");

   return (
    <div className="mx-auto max-w-md space-y-6 rounded-lg border border-white/25 bg-white/5 p-6">
        <h1 className="text-2xl font-bold uppercase tracking-widest">New barber</h1>
        <CreateBarberForm />
    </div>
    );
}

export default function CreateBarbers() {
    return (
        <>
            <Suspense fallback={<p>Loading...</p>}>
                <NewBarberContent />
            </Suspense>
        </>
    );
}