import { Prisma } from "@/generated/prisma";
import prisma from "@/lib/prisma";

const getDelegate = () => {
    const p: any = prisma;
    if (p && p.rEGRL002) return p.rEGRL002;
    // Fallback if cached globalThis.prisma didn't have rEGRL002
    try {
        const { PrismaClient } = require("@/generated/prisma");
        const adapter = (globalThis as any).prismaAdapter;
        const freshClient = new PrismaClient({ adapter });
        (globalThis as any).prisma = freshClient;
        return freshClient.rEGRL002;
    } catch {
        return p?.rEGRL002;
    }
};

export const findREGRL002s = async (query?: Object) => {
    try {
        const delegate = getDelegate();
        const regrl002 = await delegate.findMany({
            where: query
        });
        return regrl002;
    } catch (e) {
        console.error("Error in findREGRL002s:", e);
        return null;
    }
};

export const createREGRL002s = async (
    regrl002: Prisma.REGRL002CreateManyInput[]
) => {
    try {
        const delegate = getDelegate();
        const result = await delegate.createMany({
            data: regrl002,
            skipDuplicates: true
        });

        return { created: true, data: result };
    } catch (e: any) {
        console.error("Error in createREGRL002s:", e.message);
        return { created: false, error: e.message };
    }
};

export const deleteREGRL002s = async (query?: Object) => {
    try {
        const delegate = getDelegate();
        const result = await delegate.deleteMany({
            where: query
        });
        return result;
    } catch (e) {
        console.error("Error in deleteREGRL002s:", e);
        return null;
    }
};

