import ExcelJS from "exceljs";
import * as fs from "fs";
import * as path from "path";
import {
    IFD001Format,
    IFD001_DESCRIPTIONS,
    IFD001_REGIONS,
    IFD001_PREFIX_TO_ROW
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

function getDirectCellValue(cell: ExcelJS.Cell): string {
    if (!cell || cell.value === null || cell.value === undefined) return "0";
    const val = cell.value;
    let str = "";
    if (typeof val === "number") {
        return String(val);
    }
    if (typeof val === "string") {
        str = val.trim();
    } else if (typeof val === "object") {
        if ("result" in val && val.result !== undefined && val.result !== null) {
            if (typeof val.result === "object" && "error" in (val.result as any)) {
                return "0";
            }
            str = String(val.result).trim();
        } else if ("richText" in val && Array.isArray(val.richText)) {
            str = val.richText.map((t) => t.text).join("").trim();
        } else if ("text" in val && (val as any).text) {
            str = String((val as any).text).trim();
        }
    } else if (cell.result !== undefined && cell.result !== null) {
        str = String(cell.result).trim();
    } else if (cell.text !== undefined && cell.text !== null) {
        str = String(cell.text).trim();
    }
    str = str.replace(/,/g, "");
    if (
        !str ||
        str === "-" ||
        str === "—" ||
        str === "–" ||
        str === "--" ||
        str.toLowerCase() === "n/a" ||
        str.toLowerCase() === "nil"
    ) {
        return "0";
    }
    const num = parseFloat(str);
    return isNaN(num) ? str : String(num);
}

const DEFAULT_REGION_COLS: Record<string, number> = {
    "A/A": 4,
    Afar: 5,
    Amhara: 6,
    "B/G": 7,
    CERS: 8,
    "D/D": 9,
    Gambella: 10,
    Harari: 11,
    Oromia: 12,
    SERS: 13,
    Sidama: 14,
    Somali: 15,
    SWERS: 16,
    Tigray: 17,
    "Not Specified": 18,
    Total: 19
};

function getRegionColumnMap(worksheet: ExcelJS.Worksheet): Record<string, number> {
    const colMap: Record<string, number> = { ...DEFAULT_REGION_COLS };
    let headerRowNum = 5;

    for (let r = 1; r <= 10; r++) {
        const row = worksheet.getRow(r);
        for (let c = 1; c <= 25; c++) {
            const cellText = getDirectCellValue(row.getCell(c));
            if (
                cellText.toLowerCase().includes("deposit reporting indicators") ||
                cellText.toLowerCase().includes("reporting indicators")
            ) {
                headerRowNum = r;
                break;
            }
        }
    }

    const headerRow = worksheet.getRow(headerRowNum);
    IFD001_REGIONS.forEach((reg) => {
        const target = reg.toLowerCase();
        for (let c = 1; c <= 30; c++) {
            const raw = getDirectCellValue(headerRow.getCell(c)).trim().toLowerCase();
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

export async function processIFD001Report(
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

        const worksheet =
            workbook.getWorksheet("IFB User file") ||
            workbook.getWorksheet("IFD001") ||
            workbook.getWorksheet("1IFD001") ||
            workbook.worksheets[0];

        if (!worksheet) {
            throw new Error("Could not find worksheet in uploaded Excel file.");
        }

        const finYear = new Date(startDate).getFullYear();
        const formattedStartDate = formatIsoString(startDate);
        const formattedEndDate = formatIsoString(endDate);

        // Update Header Metadata cells (Column C rows 1-4)
        worksheet.getCell("C1").value = instCode;
        worksheet.getCell("C2").value = finYear;
        worksheet.getCell("C3").value = formattedStartDate;
        worksheet.getCell("C4").value = formattedEndDate;

        const regionColMap = getRegionColumnMap(worksheet);
        const valuesMap: Record<string, string> = {};

        for (const itemMeta of IFD001_DESCRIPTIONS) {
            const desc = itemMeta.desc;
            const lastUnderscore = desc.lastIndexOf("_");
            const prefix = desc.substring(0, lastUnderscore);
            const region = desc.substring(lastUnderscore + 1);

            const rowNum = IFD001_PREFIX_TO_ROW[prefix] ?? 0;
            const colNum = regionColMap[region] || DEFAULT_REGION_COLS[region] || 4;

            let valStr = "0";
            if (rowNum > 0) {
                const cell = worksheet.getRow(rowNum).getCell(colNum);
                valStr = getDirectCellValue(cell);
            }

            valuesMap[itemMeta.code] = valStr;

            // Ensure clean numeric values in output Excel file
            if (rowNum > 0) {
                const cell = worksheet.getRow(rowNum).getCell(colNum);
                const n = parseFloat(valStr);
                cell.value = isNaN(n) ? valStr : n;
            }
        }

        const jsonOutput = IFD001Format(
            "1IFD001",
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
            itemCount: IFD001_DESCRIPTIONS.length
        };
    } catch (err: any) {
        console.error("Error in processIFD001Report:", err);
        return {
            success: false,
            error: err.message || "Failed to process IFD001 report template."
        };
    }
}

export async function jsonToExcelIFD001(
    jsonData: any,
    outputExcelPath?: string
): Promise<ExcelJS.Workbook> {
    const templatePath = path.join(process.cwd(), "templates", "IFD001.xlsx");

    const workbook = new ExcelJS.Workbook();
    if (fs.existsSync(templatePath)) {
        await workbook.xlsx.readFile(templatePath);
    } else {
        workbook.addWorksheet("IFB User file");
    }

    let worksheet =
        workbook.getWorksheet("IFB User file") ||
        workbook.getWorksheet("IFD001") ||
        workbook.getWorksheet("1IFD001") ||
        workbook.worksheets[0];

    if (!worksheet) {
        worksheet = workbook.addWorksheet("IFB User file");
    }

    // Set Header Metadata (C1..C4)
    if (jsonData.ReturnKey) worksheet.getCell("A1").value = jsonData.ReturnKey;
    if (jsonData.InstCode) worksheet.getCell("C1").value = jsonData.InstCode;
    if (jsonData.FinYear) worksheet.getCell("C2").value = Number(jsonData.FinYear);
    if (jsonData.StartDate) worksheet.getCell("C3").value = formatIsoString(jsonData.StartDate);
    if (jsonData.EndDate) worksheet.getCell("C4").value = formatIsoString(jsonData.EndDate);

    // Clear all data cells in rows 7..112, columns 4..19 first
    // so no stale sample/dummy values from the template leak into the generated file!
    for (let r = 7; r <= 112; r++) {
        const row = worksheet.getRow(r);
        for (let c = 4; c <= 19; c++) {
            row.getCell(c).value = 0;
        }
    }

    // Build lookup map: Code -> Value
    const itemsMap = new Map<string, string>();
    if (Array.isArray(jsonData.ReturnItemsList)) {
        for (const item of jsonData.ReturnItemsList) {
            if (item && item.Code) {
                itemsMap.set(item.Code, item.Value);
            }
        }
    }

    const regionColMap = getRegionColumnMap(worksheet);

    for (const itemMeta of IFD001_DESCRIPTIONS) {
        const desc = itemMeta.desc;
        const lastUnderscore = desc.lastIndexOf("_");
        const prefix = desc.substring(0, lastUnderscore);
        const region = desc.substring(lastUnderscore + 1);

        const rowNum = IFD001_PREFIX_TO_ROW[prefix] ?? 0;
        const colNum = regionColMap[region] || DEFAULT_REGION_COLS[region] || 4;

        if (rowNum > 0 && colNum >= 4) {
            const rawVal = itemsMap.get(itemMeta.code);
            let num = 0;
            if (rawVal !== undefined && rawVal !== null && rawVal !== "") {
                const parsed = parseFloat(String(rawVal).replace(/,/g, ""));
                num = isNaN(parsed) ? 0 : parsed;
            }
            worksheet.getRow(rowNum).getCell(colNum).value = num;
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
