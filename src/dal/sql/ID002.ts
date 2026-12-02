import { Prisma } from "@/generated/prisma";
import prisma from "@/lib/prisma";

const getDelegate = () => {
    const p: any = prisma;
    if (p && p.iD002) return p.iD002;
    try {
        const { PrismaClient } = require("@/generated/prisma");
        const adapter = (globalThis as any).prismaAdapter;
        const freshClient = new PrismaClient({ adapter });
        (globalThis as any).prisma = freshClient;
        return freshClient.iD002;
    } catch {
        return p?.iD002;
    }
};

export const findID002s = async (query?: Object) => {
    try {
        const delegate = getDelegate();
        const id002 = await delegate.findMany({
            where: query
        });
        return id002;
    } catch (e) {
        console.error("Error in findID002s:", e);
        return null;
    }
};

export const createID002s = async (
    id002: Prisma.ID002CreateManyInput[]
) => {
    try {
        const delegate = getDelegate();
        const result = await delegate.createMany({
            data: id002,
            skipDuplicates: true
        });

        return { created: true, data: result };
    } catch (e: any) {
        console.error("Error in createID002s:", e.message);
        return { created: false, error: e.message };
    }
};

export const deleteID002s = async (query?: Object) => {
    try {
        const delegate = getDelegate();
        const result = await delegate.deleteMany({
            where: query
        });
        return result;
    } catch (e) {
        console.error("Error in deleteID002s:", e);
        return null;
    }
};
