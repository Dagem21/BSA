require("@/models/userSchema");
require("@/models/reportTypeSchema");

import { ReportTypeDto } from "@/dto/reportType";
const mongoose = require("mongoose");
const reportTypeSchema = mongoose.model("reporttypes");

export const findReportType = async (id: string) => {
    try {
        const reportType = await reportTypeSchema.findById(id);
        return reportType;
    } catch (e) {
        return null;
    }
};

export const findReportTypes = async (filter?: ReportTypeDto) => {
    try {
        const reportType = await reportTypeSchema.find(filter);
        return reportType;
    } catch (e) {
        return null;
    }
};

let indexesSynced = false;

const ensureReportTypeIndexes = async () => {
    if (indexesSynced) return;
    try {
        const indexes = await reportTypeSchema.collection.indexes();
        const legacyIdx = indexes.find((idx: any) => idx.name === "reportId_1");
        if (legacyIdx) {
            await reportTypeSchema.collection.dropIndex("reportId_1");
        }
        await reportTypeSchema.syncIndexes();
        indexesSynced = true;
    } catch (e) {
        console.warn("Could not sync reporttypes indexes:", e);
    }
};

export const createReportType = async (reportType: ReportTypeDto) => {
    try {
        await ensureReportTypeIndexes();
        const reportTypeCreated = await reportTypeSchema.create(reportType);
        return { created: reportTypeCreated };
    } catch (e: any) {
        console.log(e);
        if (e?.code === 11000) {
            return {
                created: false,
                error: `Report type '${reportType.reportId}' with service '${reportType.service}' already exists.`
            };
        }
        return { created: false };
    }
};

export const updateReportType = async (
    id: string | null,
    update: ReportTypeDto
) => {
    try {
        await ensureReportTypeIndexes();
        const reportTypeUpdated = await reportTypeSchema.updateOne(
            { _id: id },
            { $set: update }
        );
        return {
            found: reportTypeUpdated.matchedCount === 1,
            updated: reportTypeUpdated.matchedCount === 1
        };
    } catch (e: any) {
        if (e?.code === 11000) {
            return {
                found: false,
                updated: false,
                error: "A report type with this Report ID and Service already exists."
            };
        }
        return { found: false, updated: false };
    }
};
