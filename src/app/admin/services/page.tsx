import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import EditServiceForm from "@/components/admin/EditServiceForm";
import Link from "next/link";
import { fetchAllServices } from "@/lib/queries/servicesForAdmin";
import ToggleServiceActive from "@/components/admin/ToggleServiceActive";
import DeleteService from "@/components/admin/DeleteService";

type Service = Awaited<ReturnType<typeof fetchAllServices>>[number];

function ServicesRow({ service }: { service: Service }) {
    return (
        <li className="flex gap-4">
            <div className="flex gap-4">
                <EditServiceForm
                service={{
                id: service.id,
                name: service.name,
                description: service.description,
                price: Number(service.price),
                durationMin: service.durationMin,
                }}
                />
                <span>{service.active ? "Active" : "Inactive"}</span>
                <ToggleServiceActive serviceId={service.id} active={service.active} />
                {!service.active && <DeleteService serviceId={service.id} />}
            </div>
        </li>
    );
}

async function ServicesContent() {
    const current = await getCurrentBarber();

    if (!current) redirect("/login");
    if (current.role !== "OWNER") redirect("/admin");

    const services = await fetchAllServices();

    const activeServices = services.filter((s) => s.active);
    const inactiveServices = services.filter((s) => !s.active);

    return (
        <>
            <Link href="/admin/services/new">Add service</Link>
            <div>
                <section>
                    <h2>Active Services</h2>
                    <ul>
                        {activeServices.map((s) => (
                                <ServicesRow key={s.id} service={s} />
                        ))}
                    </ul>
                </section>

                <section>
                    <h2>Inactive Services</h2>
                    <ul>
                        {inactiveServices.map((s) => (
                                <ServicesRow key={s.id} service={s} />
                        ))}
                    </ul>
                </section>
            </div>
        </>
    );
}

export default function ServicesPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <ServicesContent />
        </Suspense>
    );
}
