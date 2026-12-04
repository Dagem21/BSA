import ExcelJS from "exceljs";
import * as fs from "fs";
import * as path from "path";
import {
    CQ001Format,
    CQ001JsonData,
    CQ001_REGIONS,
    CQ001_ROW_CODE_MAPPING
} from "./jsonFormat";

function formatIsoString(dateVal: any): string {
    if (!dateVal) return "";
    if (dateVal instanceof Date) {
        if (isNaN(dateVal.getTime())) return "";
        const yyyy = dateVal.getFullYear();
        const mm = String(dateVal.getMonth() + 1).padStart(2, "0");
        const dd = String(dateVal.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}T00:00:00`;
    }
    const str = String(dateVal).trim();
    if (!str) return "";
    if (str.includes("T")) {
        const parts = str.split("T");
        return `${parts[0]}T00:00:00`;
    }
    const d = new Date(str);
    if (!isNaN(d.getTime())) {
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}T00:00:00`;
    }
    return str;
}

function getDirectCellText(cell: ExcelJS.Cell | undefined): string {
    if (!cell || cell.value === null || cell.value === undefined) return "";
    const val = cell.value;
    if (typeof val === "number") return String(val);
    if (typeof val === "string") return val.trim();
    if (typeof val === "object") {
        if ("result" in val && val.result !== undefined && val.result !== null) {
            if (typeof val.result === "object" && "error" in (val.result as any)) {
                return "";
            }
            return String(val.result).trim();
        }
        if ("richText" in val && Array.isArray(val.richText)) {
            return val.richText.map((t) => t.text).join("").trim();
        }
        if ("text" in val && (val as any).text) {
            return String((val as any).text).trim();
        }
    }
    if (cell.result !== undefined && cell.result !== null) {
        return String(cell.result).trim();
    }
    if (cell.text !== undefined && cell.text !== null) {
        return String(cell.text).trim();
    }
    return "";
}

function parseNumericCell(cell: ExcelJS.Cell | undefined): {
    num: number;
    hasFormula: boolean;
} {
    if (!cell || cell.value === null || cell.value === undefined) {
        return { num: 0, hasFormula: false };
    }
    const val = cell.value;
    const hasFormula =
        typeof val === "object" &&
        val !== null &&
        ("formula" in val || "sharedFormula" in val);

    const rawText = getDirectCellText(cell).replace(/,/g, "");
    if (
        !rawText ||
        rawText === "-" ||
        rawText === "—" ||
        rawText === "–" ||
        rawText === "--" ||
        rawText.toLowerCase() === "n/a" ||
        rawText.toLowerCase() === "nil"
    ) {
        return { num: 0, hasFormula };
    }

    const parsed = parseFloat(rawText);
    return { num: isNaN(parsed) ? 0 : parsed, hasFormula };
}

function roundClean(n: number): number {
    return Math.round(n * 1e6) / 1e6;
}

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

function getRegionColumnMap(worksheet: ExcelJS.Worksheet): Record<string, number> {
    const colMap: Record<string, number> = { ...DEFAULT_REGION_COLS };
    let headerRowNum = 5;

    for (let r = 1; r <= 10; r++) {
        const row = worksheet.getRow(r);
        for (let c = 1; c <= 20; c++) {
            const cellText = getDirectCellText(row.getCell(c)).toLowerCase();
            if (
                cellText.includes("credit reporting indicator") ||
                cellText.includes("metric breakdown") ||
                cellText === "a/a"
            ) {
                headerRowNum = r;
                break;
            }
        }
    }

    const headerRow = worksheet.getRow(headerRowNum);
    CQ001_REGIONS.forEach((reg) => {
        const target = reg.toLowerCase();
        for (let c = 1; c <= 25; c++) {
            const raw = getDirectCellText(headerRow.getCell(c)).trim().toLowerCase();
            if (!raw) continue;
            if (target === "harari" && (raw === "harar" || raw === "harari")) {
                colMap[reg] = c;
                break;
            }
            if (target === "oromia" && (raw === "oromiya" || raw === "oromia")) {
                colMap[reg] = c;
                break;
            }
            if (raw === target) {
                colMap[reg] = c;
                break;
            }
        }
    });

    return colMap;
}

function resolveTemplatePath(): string | null {
    const templatesDir = path.join(process.cwd(), "templates");
    const candidates = ["CQ001.xlsx", "CQ001 (1).xlsx"];
    for (const name of candidates) {
        const p = path.join(templatesDir, name);
        if (fs.existsSync(p)) return p;
    }
    return null;
}

function getWorksheet(workbook: ExcelJS.Workbook): ExcelJS.Worksheet | undefined {
    return (
        workbook.getWorksheet("Con Credit User file") ||
        workbook.getWorksheet("CQ001") ||
        workbook.getWorksheet("IF1CQ001") ||
        workbook.worksheets[0]
    );
}

function extractCQ001Values(
    worksheet: ExcelJS.Worksheet,
    writeCleanNumbersBack = false
): Record<string, string> {
    const regionColMap = getRegionColumnMap(worksheet);
    // Track numeric grid by rowNumber -> 16-element array (indices 0..14 leaf regions, 15 Total)
    const rowValues = new Map<number, number[]>();

    // Pass 1: Read all leaf rows and leaf columns directly
    for (const rowDef of CQ001_ROW_CODE_MAPPING) {
        const row = worksheet.getRow(rowDef.rowNumber);
        const vals: number[] = Array(CQ001_REGIONS.length).fill(0);
        if (!rowDef.sumOfRows) {
            for (let cIdx = 0; cIdx < CQ001_REGIONS.length - 1; cIdx++) {
                const region = CQ001_REGIONS[cIdx];
                const colNum = regionColMap[region] || DEFAULT_REGION_COLS[region];
                const { num } = parseNumericCell(row.getCell(colNum));
                vals[cIdx] = num;
            }
        }
        rowValues.set(rowDef.rowNumber, vals);
    }

    // Pass 2: Resolve Total rows (sumOfRows) for leaf columns
    for (const rowDef of CQ001_ROW_CODE_MAPPING) {
        if (!rowDef.sumOfRows) continue;
        const row = worksheet.getRow(rowDef.rowNumber);
        const vals = rowValues.get(rowDef.rowNumber)!;

        for (let cIdx = 0; cIdx < CQ001_REGIONS.length - 1; cIdx++) {
            const region = CQ001_REGIONS[cIdx];
            const colNum = regionColMap[region] || DEFAULT_REGION_COLS[region];
            const { num, hasFormula } = parseNumericCell(row.getCell(colNum));

            let computedSum = 0;
            for (const srcRow of rowDef.sumOfRows) {
                computedSum += rowValues.get(srcRow)?.[cIdx] ?? 0;
            }
            computedSum = roundClean(computedSum);

            // Use computed leaf sum when formula exists or Excel cell is empty; otherwise keep explicit manual total
            if (hasFormula || num === 0) {
                vals[cIdx] = computedSum !== 0 ? computedSum : num;
            } else {
                vals[cIdx] = num;
            }
        }
    }

    // Pass 3: Resolve Total column (index 15 = "Total") across all rows
    const totalColIdx = CQ001_REGIONS.length - 1;
    const totalColNum =
        regionColMap[CQ001_REGIONS[totalColIdx]] ||
        DEFAULT_REGION_COLS[CQ001_REGIONS[totalColIdx]];

    for (const rowDef of CQ001_ROW_CODE_MAPPING) {
        const row = worksheet.getRow(rowDef.rowNumber);
        const vals = rowValues.get(rowDef.rowNumber)!;
        const { num, hasFormula } = parseNumericCell(row.getCell(totalColNum));

        let rowSum = 0;
        for (let cIdx = 0; cIdx < totalColIdx; cIdx++) {
            rowSum += vals[cIdx];
        }
        rowSum = roundClean(rowSum);

        if (hasFormula || num === 0) {
            vals[totalColIdx] = rowSum !== 0 ? rowSum : num;
        } else {
            vals[totalColIdx] = num;
        }
    }

    // Build final valuesMap and optionally normalize Excel cells
    const valuesMap: Record<string, string> = {};
    for (const rowDef of CQ001_ROW_CODE_MAPPING) {
        const row = worksheet.getRow(rowDef.rowNumber);
        const vals = rowValues.get(rowDef.rowNumber)!;
        for (let cIdx = 0; cIdx < CQ001_REGIONS.length; cIdx++) {
            const code = rowDef.codes[cIdx];
            const region = CQ001_REGIONS[cIdx];
            const finalNum = roundClean(vals[cIdx]);
            valuesMap[code] = String(finalNum);

            if (writeCleanNumbersBack) {
                const colNum = regionColMap[region] || DEFAULT_REGION_COLS[region];
                row.getCell(colNum).value = finalNum;
            }
        }
    }

    return valuesMap;
}

export function processCQ001(worksheet: ExcelJS.Worksheet): CQ001JsonData {
    const instCode = getDirectCellText(worksheet.getCell("C1")) || "0000001";
    const finYearRaw = getDirectCellText(worksheet.getCell("C2"));
    const startRaw = worksheet.getCell("C3").value;
    const endRaw = worksheet.getCell("C4").value;

    const formattedStartDate =
        formatIsoString(startRaw) || `${new Date().getFullYear()}-01-01T00:00:00`;
    const formattedEndDate =
        formatIsoString(endRaw) || `${new Date().getFullYear()}-12-31T00:00:00`;
    const finYear =
        parseInt(finYearRaw, 10) ||
        new Date(formattedStartDate).getFullYear() ||
        new Date().getFullYear();

    const valuesMap = extractCQ001Values(worksheet, false);
    return CQ001Format(
        "IF1CQ001",
        instCode,
        finYear,
        formattedStartDate,
        formattedEndDate,
        valuesMap
    );
}

export async function processCQ001Report(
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
            throw new Error("Could not find worksheet in uploaded CQ001 Excel file.");
        }

        const finYear = new Date(startDate).getFullYear();
        const formattedStartDate = formatIsoString(startDate);
        const formattedEndDate = formatIsoString(endDate);

        // Update Header Metadata cells (Column C rows 1-4)
        worksheet.getCell("A1").value = "IF1CQ001";
        worksheet.getCell("C1").value = instCode;
        worksheet.getCell("C2").value = finYear;
        worksheet.getCell("C3").value = formattedStartDate;
        worksheet.getCell("C4").value = formattedEndDate;

        const valuesMap = extractCQ001Values(worksheet, true);

        const jsonOutput = CQ001Format(
            "IF1CQ001",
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
        await workbook.xlsx.writeFile(outputExcelPath);

        return {
            success: true,
            jsonPath: outputJsonPath,
            excelPath: outputExcelPath,
            itemCount: jsonOutput.ReturnItemsList.length
        };
    } catch (err: any) {
        console.error("Error in processCQ001Report:", err);
        return {
            success: false,
            error: err.message || "Failed to process CQ001 report template."
        };
    }
}

export async function jsonToExcelCQ001(
    jsonData: any,
    outputExcelPath?: string
): Promise<ExcelJS.Workbook> {
    const templatePath = resolveTemplatePath();
    const workbook = new ExcelJS.Workbook();

    if (templatePath) {
        await workbook.xlsx.readFile(templatePath);
    } else {
        workbook.addWorksheet("Con Credit User file");
    }

    let worksheet = getWorksheet(workbook);
    if (!worksheet) {
        worksheet = workbook.addWorksheet("Con Credit User file");
    }

    worksheet.getCell("A1").value = jsonData?.ReturnKey || "IF1CQ001";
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

    for (const rowDef of CQ001_ROW_CODE_MAPPING) {
        const row = worksheet.getRow(rowDef.rowNumber);
        for (let cIdx = 0; cIdx < CQ001_REGIONS.length; cIdx++) {
            const code = rowDef.codes[cIdx];
            const region = CQ001_REGIONS[cIdx];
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

    if (outputExcelPath) {
        const outDir = path.dirname(outputExcelPath);
        if (!fs.existsSync(outDir)) {
            fs.mkdirSync(outDir, { recursive: true });
        }
        await workbook.xlsx.writeFile(outputExcelPath);
    }

    return workbook;
}
