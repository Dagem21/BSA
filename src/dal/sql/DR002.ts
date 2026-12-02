import { Prisma } from "@/generated/prisma";
import prisma from "@/lib/prisma";

const getDelegate = () => {
    const p: any = prisma;
    if (p && p.dR002) return p.dR002;
    try {
        const { PrismaClient } = require("@/generated/prisma");
        const adapter = (globalThis as any).prismaAdapter;
        const freshClient = new PrismaClient({ adapter });
        (globalThis as any).prisma = freshClient;
        return freshClient.dR002;
    } catch {
        return p?.dR002;
    }
};

export const findDR002s = async (query?: Object) => {
    try {
        const delegate = getDelegate();
        const dr002 = await delegate.findMany({
            where: query
        });
        return dr002;
    } catch (e) {
        console.error("Error in findDR002s:", e);
        return null;
    }
};

export const createDR002s = async (
    dr002: Prisma.DR002CreateManyInput[]
) => {
    try {
        const delegate = getDelegate();
        const result = await delegate.createMany({
            data: dr002,
            skipDuplicates: true
        });

        return { created: true, data: result };
    } catch (e: any) {
        console.error("Error in createDR002s:", e.message);
        return { created: false, error: e.message };
    }
};

export const deleteDR002s = async (query?: Object) => {
    try {
        const delegate = getDelegate();
        const result = await delegate.deleteMany({
            where: query
        });
        return result;
    } catch (e) {
        console.error("Error in deleteDR002s:", e);
        return null;
    }
};
