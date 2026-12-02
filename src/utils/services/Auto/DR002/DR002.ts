import { DR002 } from "@/generated/prisma";
import * as path from "path";
import * as fs from "fs";
import { jsonFormat } from "./jsonFormat";
import { generateFileName } from "@/utils/generateFileName";
import { toExcel } from "../../DR002/DR002";

function formatIsoMidnight(d: Date): string {
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(d.getUTCDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}T00:00:00`;
}

export async function populateDR002Report(
    intCode: string,
    rowsData: DR002[],
    startDate: Date,
    endDate: Date,
    reportTypeID: string
): Promise<any> {
    try {
        const fileName = generateFileName(reportTypeID);

        const fileNameExcel = `${fileName}.xlsx`;
        const fileNameJson = `${fileName}.json`;

        const rootDir = process.cwd();

        const outputDirExcel = path.join(rootDir, "reports", "excel");
        const outputPathExcel = path.join(outputDirExcel, fileNameExcel);

        const outputDirJson = path.join(rootDir, "reports", "json");
        const outputPathJson = path.join(outputDirJson, fileNameJson);

        if (!fs.existsSync(outputDirExcel)) {
            fs.mkdirSync(outputDirExcel, { recursive: true });
        }

        if (!fs.existsSync(outputDirJson)) {
            fs.mkdirSync(outputDirJson, { recursive: true });
        }

        await generateJson(
            intCode,
            startDate.getUTCFullYear(),
            formatIsoMidnight(startDate),
            formatIsoMidnight(endDate),
            rowsData,
            outputPathJson
        );

        await toExcel(outputPathJson, outputPathExcel);

        return { created: true, fileNameExcel, fileNameJson };
    } catch (error) {
        console.error("Error populating DR002 report:", error);
        return { created: false };
    }
}

async function generateJson(
    instCode: string,
    finYear: number,
    startDate: string,
    endDate: string,
    rowsData: DR002[],
    outputPathJson: string
): Promise<boolean> {
    const jsonPayload = await jsonFormat(
        "DEP_RAN&REG_DR002",
        instCode,
        finYear,
        startDate,
        endDate,
        rowsData
    );

    const jsonString = JSON.stringify(jsonPayload, null, 2);
    fs.writeFileSync(outputPathJson, jsonString, "utf8");

    return true;
}
