"use server"

import { prisma } from "../prisma";
import { getCurrentBarber } from "../get-session";
import { revalidatePath } from "next/cache";
import { authAdmin } from "../auth-admin";
import { updateTag } from "next/cache";

function validateBarberInput(
    name: string,
    email: string,
    password: string,
) {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName) {
        return { ok: false as const, error: "Name is required." };
    }
    if (!cleanEmail) {
        return { ok: false as const, error: "Email is required." };
    }
    if (password.length < 8) {
        return { ok: false as const, error: "Password must be at least 8 characters." };
    }

    return {
        ok: true as const,
        data: {
            name: cleanName,
            email: cleanEmail,
            password,
        },
    };
}

export async function createBarber(name: string, email: string, password: string) {
    const current = await getCurrentBarber();

    if(!current) {
        return { ok: false, error: "Invalid barber."};
    }
    if(current.role !== "OWNER") {
        return { ok: false, error: "Not allowed."};
    }

    const parsed = validateBarberInput(name, email, password);
    if(!parsed.ok) return parsed;

    let userId: string;

    try {
        const existingUser = await prisma.user.findUnique({
        where: { email: parsed.data.email },
        });

        if(existingUser) {
        return { ok: false, error: "User email already exists."};
        }

        const result = await authAdmin.api.signUpEmail({
            body: parsed.data ,
        });
        userId = result.user.id;
    } catch (error) {
        console.error(error);
        return { ok: false, error: "Could not create account."};
    }

    try {

        await prisma.barber.create({
            data: {
                name: parsed.data.name, 
                userId,
                role: "BARBER",
            },
        });
        updateTag("barbers");
    } catch(error) {
        console.error(error);
        await prisma.user.delete({
        where: { id: userId },
        });
        return { ok: false, error: "Could not create barber." };
    }
    revalidatePath("/");
    revalidatePath("/admin", "layout");
    return { ok: true };
}

export async function setBarberActive(barberId: number, active: boolean){
    const current = await getCurrentBarber();

    if(!current) {
        return { ok: false, error: "Invalid barber."};
    }
    if(current.role !== "OWNER") {
        return { ok: false, error: "Not allowed."};
    }
    if(!Number.isInteger(barberId)|| typeof active !== "boolean") {
        return { ok: false, error: "Invalid request."};
    }

    const selectedBarber = await prisma.barber.findUnique({
        where: { id: barberId},
        select: { role: true, },
    });
    if(!selectedBarber) {
        return { ok: false, error: "Invalid barber."};
    }
    if(selectedBarber.role === "OWNER"){
        return { ok: false, error: "Can't deactivate the owner."};
    }

    try {
        await prisma.barber.update({
            where: { id: barberId },
            data: { active },
        });
        updateTag("barbers");
    } catch (error) {
        console.error(error);
        return { ok: false, error: "Could not update the barber."};
    }
    revalidatePath("/");
    revalidatePath("/admin", "layout");
    return { ok: true };
}

export async function deleteBarber(barberId: number) {
    const current = await getCurrentBarber();

    if(!current) {
        return { ok: false, error: "Invalid barber."};
    }
    if(current.role !== "OWNER") {
        return { ok: false, error: "Not allowed."};
    }
    if(!Number.isInteger(barberId)) {
        return { ok: false, error: "Invalid request."};
    }

    try {
    const target = await prisma.barber.findUnique({
        where: { id: barberId },
        select: { role: true, active: true, userId: true },
    });

    if (!target) {
        return { ok: false, error: "Barber not found." };
    }
    if (target.role === "OWNER") {
        return { ok: false, error: "Can't delete the owner." };
    }
    if (target.active) {
        return { ok: false, error: "Deactivate the barber first." };
    }

    await prisma.$transaction(async (tx) => {
        await tx.barber.delete({
            where: { id: barberId, active: false },
        });

        if (target.userId) {
            await tx.user.delete({
                where: { id: target.userId },
            });
        }
    });
    updateTag("barbers");
} catch (error) {
    const code = (error as { code?: string }).code;

    if (code === "P2003") {
        return {
            ok: false,
            error: "This barber has linked records and can't be deleted. Keep them deactivated instead.",
        };
    }
    if (code === "P2025") {
        return { ok: false, error: "Barber not found, or they're still active." };
    }

    console.error(error);
    return { ok: false, error: "Could not delete barber." };
}
    revalidatePath("/");
    revalidatePath("/admin", "layout");
    return { ok: true };
}