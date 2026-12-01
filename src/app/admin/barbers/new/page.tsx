import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import CreateBarberForm from "@/components/admin/CreateBarberForm";

async function NewBarberContent() {
    const current = await getCurrentBarber();

    if(!current) redirect("/login");
    if(current.role !== "OWNER") redirect("/admin");

    return <CreateBarberForm />;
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