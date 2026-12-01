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
        <li className="space-y-3 rounded-lg border border-white/25 bg-white/5 p-4">
            <EditServiceForm
                service={{
                    id: service.id,
                    name: service.name,
                    description: service.description,
                    price: Number(service.price),
                    durationMin: service.durationMin,
                }}
            />
            <div className="flex flex-wrap gap-2">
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
    <div className="space-y-10">
        <div className="flex items-center justify-between gap-3">
            <h1 className="text-2xl font-bold uppercase tracking-widest">Services</h1>
            <Link
                href="/admin/services/new"
                className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/80"
            >
                + Add service
            </Link>
        </div>

        <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Active services
            </h2>
            <ul className="space-y-2">
                {activeServices.map((s) => (
                    <ServicesRow key={s.id} service={s} />
                ))}
            </ul>
        </section>

        <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Inactive services
            </h2>
            {inactiveServices.length === 0 ? (
                <p className="text-sm text-white/50">No inactive services.</p>
            ) : (
                <ul className="space-y-2">
                    {inactiveServices.map((s) => (
                        <ServicesRow key={s.id} service={s} />
                    ))}
                </ul>
            )}
        </section>
    </div>
);
}

export default function ServicesPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <ServicesContent />
        </Suspense>
    );
}
