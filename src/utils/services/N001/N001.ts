import ExcelJS from "exceljs";
import * as fs from "fs";
import * as path from "path";
import {
    N001Format,
    N001JsonData,
    N001_REGIONS,
    N001_ROW_CODE_MAPPING
} from "./jsonFormat";

export function formatIsoString(val: any): string {
    if (!val) return "";
    if (val instanceof Date) {
        const y = val.getFullYear();
        const m = String(val.getMonth() + 1).padStart(2, "0");
        const d = String(val.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}T00:00:00`;
    }
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
        return str.length === 10 ? `${str}T00:00:00` : str.slice(0, 19);
    }
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) {
        const y = parsed.getFullYear();
        const m = String(parsed.getMonth() + 1).padStart(2, "0");
        const d = String(parsed.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}T00:00:00`;
    }
    return str;
}

function getDirectCellText(cell: ExcelJS.Cell | undefined): string {
    if (!cell) return "";
    const val = cell.value;
    if (val === null || val === undefined) return "";
    if (typeof val === "object") {
        if ("result" in val && val.result !== undefined && val.result !== null) {
            if (typeof val.result === "object" && "error" in val.result) {
                return "";
            }
            return String(val.result).trim();
        }
        if ("richText" in val && Array.isArray((val as any).richText)) {
            return (val as any).richText
                .map((rt: any) => rt.text || "")
                .join("")
                .trim();
        }
        if ("text" in val && (val as any).text !== undefined) {
            return String((val as any).text).trim();
        }
    }
    return String(val).trim();
}

function parseNumericCell(cell: ExcelJS.Cell | undefined): number {
    if (!cell) return 0;
    let raw: any = cell.value;
    if (raw && typeof raw === "object") {
        if ("result" in raw) {
            if (
                raw.result === undefined ||
                raw.result === null ||
                (typeof raw.result === "object" && "error" in raw.result)
            ) {
                return 0;
            }
            raw = raw.result;
        } else if ("richText" in raw && Array.isArray(raw.richText)) {
            raw = raw.richText.map((rt: any) => rt.text || "").join("");
        } else if ("text" in raw) {
            raw = raw.text;
        }
    }
    if (raw === null || raw === undefined || raw === "") return 0;
    if (typeof raw === "number") return isNaN(raw) ? 0 : raw;
    const cleaned = String(raw).replace(/,/g, "").trim();
    if (cleaned === "" || cleaned === "-") return 0;
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
}

function roundClean(num: number): number {
    return Math.round((num + Number.EPSILON) * 10000) / 10000;
}

// Column B(2) through Column Q(17) correspond 1:1 with N001_REGIONS
const DEFAULT_REGION_COLS: Record<string, number> = {
    "A/A": 2,
    Afar: 3,
    Amhara: 4,
    "B/G": 5,
    CERS: 6,
    "D/D": 7,
    Gambella: 8,
    Harari: 9,
    Oromia: 10,
    SERS: 11,
    Sidama: 12,
    Somali: 13,
    SWERS: 14,
    Tigray: 15,
    "Not Specified": 16,
    Total: 17
};

function getRegionColumnMap(
    worksheet: ExcelJS.Worksheet
): Record<string, number> {
    const colMap: Record<string, number> = { ...DEFAULT_REGION_COLS };
    const headerRow = worksheet.getRow(5);

    const normalize = (s: string) =>
        s.toLowerCase().replace(/[^a-z0-9]/g, "");

    headerRow.eachCell((cell, colNumber) => {
        if (colNumber < 2) return;
        const txt = getDirectCellText(cell);
        if (!txt) return;
        const norm = normalize(txt);
        for (const reg of N001_REGIONS) {
            if (normalize(reg) === norm) {
                colMap[reg] = colNumber;
                break;
            }
        }
    });

    return colMap;
}

function resolveTemplatePath(): string | null {
    const candidates = ["N001.xlsx", "N001 (1).xlsx"];
    for (const candidate of candidates) {
        const p = path.join(process.cwd(), "templates", candidate);
        if (fs.existsSync(p)) return p;
    }
    return null;
}

function getWorksheet(workbook: ExcelJS.Workbook): ExcelJS.Worksheet | undefined {
    return (
        workbook.getWorksheet("Transaction User file") ||
        workbook.getWorksheet("N001") ||
        workbook.getWorksheet("TXN001") ||
        workbook.worksheets[0]
    );
}

function extractN001Values(
    worksheet: ExcelJS.Worksheet,
    updateTotalsInSheet: boolean = false
): Record<string, number> {
    const regionColMap = getRegionColumnMap(worksheet);
    const rowValues: Record<number, number[]> = {};

    // Pass 1: Read leaf (non-total) rows for regional columns (0 .. N-2)
    for (const rowDef of N001_ROW_CODE_MAPPING) {
        const row = worksheet.getRow(rowDef.rowNumber);
        const vals: number[] = Array(N001_REGIONS.length).fill(0);
        if (!rowDef.isTotal) {
            for (let cIdx = 0; cIdx < N001_REGIONS.length - 1; cIdx++) {
                const region = N001_REGIONS[cIdx];
                const colNum =
                    regionColMap[region] || DEFAULT_REGION_COLS[region];
                vals[cIdx] = roundClean(parseNumericCell(row.getCell(colNum)));
            }
        }
        rowValues[rowDef.rowNumber] = vals;
    }

    // Pass 2: Compute Total rows vertically from childRows if present, or fall back to cached sheet value
    for (const rowDef of N001_ROW_CODE_MAPPING) {
        if (!rowDef.isTotal) continue;
        const vals = rowValues[rowDef.rowNumber];
        const row = worksheet.getRow(rowDef.rowNumber);

        for (let cIdx = 0; cIdx < N001_REGIONS.length - 1; cIdx++) {
            const region = N001_REGIONS[cIdx];
            const colNum =
                regionColMap[region] || DEFAULT_REGION_COLS[region];
            let sum = 0;
            if (rowDef.childRows && rowDef.childRows.length > 0) {
                for (const childRowNum of rowDef.childRows) {
                    sum += rowValues[childRowNum]?.[cIdx] || 0;
                }
                sum = roundClean(sum);
            }
            const sheetVal = roundClean(parseNumericCell(row.getCell(colNum)));
            vals[cIdx] = sum !== 0 ? sum : sheetVal;
        }
    }

    // Pass 3: Compute column "Total" horizontally across regions (cols 0 .. N-2)
    const totalColIdx = N001_REGIONS.length - 1;
    const totalColNum =
        regionColMap[N001_REGIONS[totalColIdx]] ||
        DEFAULT_REGION_COLS[N001_REGIONS[totalColIdx]];

    for (const rowDef of N001_ROW_CODE_MAPPING) {
        const vals = rowValues[rowDef.rowNumber];
        let horizSum = 0;
        for (let cIdx = 0; cIdx < totalColIdx; cIdx++) {
            horizSum += vals[cIdx] || 0;
        }
        horizSum = roundClean(horizSum);
        const sheetTotal = roundClean(
            parseNumericCell(worksheet.getRow(rowDef.rowNumber).getCell(totalColNum))
        );
        vals[totalColIdx] = horizSum !== 0 ? horizSum : sheetTotal;

        if (updateTotalsInSheet && rowDef.isTotal) {
            const row = worksheet.getRow(rowDef.rowNumber);
            for (let cIdx = 0; cIdx < totalColIdx; cIdx++) {
                const reg = N001_REGIONS[cIdx];
                const colNum = regionColMap[reg] || DEFAULT_REGION_COLS[reg];
                row.getCell(colNum).value = vals[cIdx];
            }
            row.getCell(totalColNum).value = vals[totalColIdx];
        } else if (updateTotalsInSheet) {
            worksheet.getRow(rowDef.rowNumber).getCell(totalColNum).value =
                vals[totalColIdx];
        }
    }

    const valuesMap: Record<string, number> = {};
    for (const rowDef of N001_ROW_CODE_MAPPING) {
        const vals = rowValues[rowDef.rowNumber];
        for (let cIdx = 0; cIdx < N001_REGIONS.length; cIdx++) {
            const code = rowDef.codes[cIdx];
            valuesMap[code] = vals[cIdx] ?? 0;
        }
    }

    return valuesMap;
}

export function processN001(worksheet: ExcelJS.Worksheet): N001JsonData {
    const instCode = getDirectCellText(worksheet.getCell("C1")) || "0000001";
    const finYearRaw = getDirectCellText(worksheet.getCell("C2"));
    const finYear = parseInt(finYearRaw, 10) || 2026;
    const startDate =
        formatIsoString(getDirectCellText(worksheet.getCell("C3"))) ||
        "2026-07-01T00:00:00";
    const endDate =
        formatIsoString(getDirectCellText(worksheet.getCell("C4"))) ||
        "2026-09-30T00:00:00";

    const valuesMap = extractN001Values(worksheet, false);
    return N001Format(
        "TXN001",
        instCode,
        finYear,
        startDate,
        endDate,
        valuesMap
    );
}

export async function processN001Report(
    instCode: string,
    inputFilePath: string,
    startDate: string,
    endDate: string,
    outputExcelPath: string,
    outputJsonPath: string
) {
    try {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(inputFilePath);

        const worksheet = getWorksheet(workbook);
        if (!worksheet) {
            throw new Error("Could not find worksheet in uploaded N001 Excel file.");
        }

        const finYear = new Date(startDate).getFullYear();
        const formattedStartDate = formatIsoString(startDate);
        const formattedEndDate = formatIsoString(endDate);

        // Update Header Metadata cells (Column C rows 1-4)
        worksheet.getCell("A1").value = "TXN001";
        worksheet.getCell("C1").value = instCode;
        worksheet.getCell("C2").value = finYear;
        worksheet.getCell("C3").value = formattedStartDate;
        worksheet.getCell("C4").value = formattedEndDate;

        const valuesMap = extractN001Values(worksheet, true);

        const jsonOutput = N001Format(
            "TXN001",
            instCode,
            finYear,
            formattedStartDate,
            formattedEndDate,
            valuesMap
        );

        const jsonDir = path.dirname(outputJsonPath);
        if (!fs.existsSync(jsonDir)) {
            fs.mkdirSync(jsonDir, { recursive: true });
        }
        fs.writeFileSync(outputJsonPath, JSON.stringify(jsonOutput, null, 4));

        const excelDir = path.dirname(outputExcelPath);
        if (!fs.existsSync(excelDir)) {
            fs.mkdirSync(excelDir, { recursive: true });
        }
        workbook.calcProperties.fullCalcOnLoad = true;
        await workbook.xlsx.writeFile(outputExcelPath);

        return {
            success: true,
            jsonPath: outputJsonPath,
            excelPath: outputExcelPath,
            itemCount: jsonOutput.ReturnItemsList.length
        };
    } catch (err: any) {
        console.error("Error in processN001Report:", err);
        return {
            success: false,
            error: err.message || "Failed to process N001 report template."
        };
    }
}

export async function jsonToExcelN001(
    jsonData: any,
    outputExcelPath?: string
): Promise<ExcelJS.Workbook> {
    const templatePath = resolveTemplatePath();
    const workbook = new ExcelJS.Workbook();

    if (templatePath) {
        await workbook.xlsx.readFile(templatePath);
    } else {
        workbook.addWorksheet("Transaction User file");
    }

    let worksheet = getWorksheet(workbook);
    if (!worksheet) {
        worksheet = workbook.addWorksheet("Transaction User file");
    }

    worksheet.getCell("A1").value = jsonData?.ReturnKey || "TXN001";
    worksheet.getCell("C1").value = jsonData?.InstCode || "0000001";
    if (jsonData?.FinYear) worksheet.getCell("C2").value = Number(jsonData.FinYear);
    if (jsonData?.StartDate) {
        worksheet.getCell("C3").value = formatIsoString(jsonData.StartDate);
    }
    if (jsonData?.EndDate) {
        worksheet.getCell("C4").value = formatIsoString(jsonData.EndDate);
    }

    const itemsMap = new Map<string, string>();
    if (Array.isArray(jsonData?.ReturnItemsList)) {
        for (const item of jsonData.ReturnItemsList) {
            if (item && item.Code) {
                itemsMap.set(item.Code, item.Value);
            }
        }
    }

    const regionColMap = getRegionColumnMap(worksheet);

    for (const rowDef of N001_ROW_CODE_MAPPING) {
        const row = worksheet.getRow(rowDef.rowNumber);
        for (let cIdx = 0; cIdx < N001_REGIONS.length; cIdx++) {
            const code = rowDef.codes[cIdx];
            const region = N001_REGIONS[cIdx];
            const colNum = regionColMap[region] || DEFAULT_REGION_COLS[region];

            const rawVal = itemsMap.get(code);
            let num = 0;
            if (rawVal !== undefined && rawVal !== null && rawVal !== "") {
                const parsed = parseFloat(String(rawVal).replace(/,/g, ""));
                num = isNaN(parsed) ? 0 : parsed;
            }
            row.getCell(colNum).value = num;
        }
    }

    workbook.calcProperties.fullCalcOnLoad = true;

    if (outputExcelPath) {
        const outDir = path.dirname(outputExcelPath);
        if (!fs.existsSync(outDir)) {
            fs.mkdirSync(outDir, { recursive: true });
        }
        await workbook.xlsx.writeFile(outputExcelPath);
    }

    return workbook;
}

export const toExcel = jsonToExcelN001;
