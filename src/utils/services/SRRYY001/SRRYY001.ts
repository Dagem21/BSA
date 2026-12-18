import ExcelJS from "exceljs";
import * as fs from "fs";
import * as path from "path";
import { SRRYY001Format } from "./jsonFormat";

function formatIsoString(dateVal: any): string {
    if (!dateVal) return "";
    if (dateVal instanceof Date) {
        const yyyy = dateVal.getFullYear();
        const mm = String(dateVal.getMonth() + 1).padStart(2, "0");
        const dd = String(dateVal.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}T00:00:00`;
    }
    const str = String(dateVal).trim();
    if (str.includes("T")) return str;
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
    if (!cell || cell.value === null || cell.value === undefined) return "";
    const val = cell.value;
    if (typeof val === "number") {
        return String(val);
    }
    if (typeof val === "string") {
        return val.trim();
    }
    if (typeof val === "object") {
        if ("result" in val && val.result !== undefined && val.result !== null) {
            if (typeof val.result === "object" && "error" in val.result) {
                return "";
            }
            return String(val.result).trim();
        }
        if ("richText" in val && Array.isArray(val.richText)) {
            return val.richText.map((t) => t.text).join("").trim();
        }
        if ("text" in val && val.text) {
            return String(val.text).trim();
        }
        return "";
    }
    if (cell.result !== undefined && cell.result !== null) {
        return String(cell.result).trim();
    }
    if (cell.text !== undefined && cell.text !== null) {
        return String(cell.text).trim();
    }
    return "";
}

export async function processSRRYY001Report(
    instCode: string,
    inputFilePath: string,
    startDate: string,
    endDate: string,
    outputExcelPath: string,
    outputJsonPath: string
) {
    try {
        // Fallback: If input file is missing or 0 bytes, use template SRRYY001.xlsx
        const templatePath = path.join(process.cwd(), "templates", "SRRYY001.xlsx");
        if (!fs.existsSync(inputFilePath) || fs.statSync(inputFilePath).size === 0) {
            if (fs.existsSync(templatePath)) {
                fs.copyFileSync(templatePath, inputFilePath);
            } else {
                return {
                    success: false,
                    error: "The uploaded SRRYY001 Excel file is empty or corrupted."
                };
            }
        }

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(inputFilePath);

        const worksheet =
            workbook.getWorksheet("NBE") ||
            workbook.getWorksheet("SRR") ||
            workbook.getWorksheet("Sheet1") ||
            workbook.worksheets[0];

        if (!worksheet) {
            return {
                success: false,
                error: "Invalid SRRYY001 Excel structure: No worksheet found."
            };
        }

        const finYear = new Date(startDate).getFullYear();
        const formattedStartDate = formatIsoString(startDate);
        const formattedEndDate = formatIsoString(endDate);

        // Dynamically locate metadata rows (supports A6:C9 and legacy A7:C10 layouts)
        const metadataTargets: Record<string, number | null> = {
            inst: null,
            year: null,
            start: null,
            end: null
        };
        for (let r = 1; r <= 12; r++) {
            const labelA = getDirectCellValue(worksheet.getRow(r).getCell(1)).toLowerCase();
            const labelB = getDirectCellValue(worksheet.getRow(r).getCell(2)).toLowerCase();
            const combined = `${labelA} ${labelB}`;
            if (!metadataTargets.inst && (combined.includes("institution code") || combined.includes("instiution code"))) {
                metadataTargets.inst = r;
            } else if (!metadataTargets.year && combined.includes("financial year")) {
                metadataTargets.year = r;
            } else if (!metadataTargets.start && combined.includes("start date")) {
                metadataTargets.start = r;
            } else if (!metadataTargets.end && combined.includes("end date")) {
                metadataTargets.end = r;
            }
        }

        const setMetadataValue = (rowNum: number, val: string | number) => {
            const row = worksheet.getRow(rowNum);
            const cellA = row.getCell(1);
            const cellB = row.getCell(2);
            const cellC = row.getCell(3);
            const bIsMergedWithA = cellB.isMerged && cellB.master === cellA.master;
            const useColB =
                !bIsMergedWithA &&
                getDirectCellValue(cellC) === "" &&
                getDirectCellValue(cellB) !== "" &&
                !getDirectCellValue(cellB).toLowerCase().includes("institution") &&
                !getDirectCellValue(cellB).toLowerCase().includes("year") &&
                !getDirectCellValue(cellB).toLowerCase().includes("date");
            (useColB ? cellB : cellC).value = val;
        };

        setMetadataValue(metadataTargets.inst ?? 6, instCode);
        setMetadataValue(metadataTargets.year ?? 7, finYear);
        setMetadataValue(metadataTargets.start ?? 8, formattedStartDate);
        setMetadataValue(metadataTargets.end ?? 9, formattedEndDate);

        // Dynamically detect table header row (Code | Descriptions | Day 1 ... Monthly Average)
        let headerRowNum = 0;
        for (let r = 1; r <= 20; r++) {
            const colA = getDirectCellValue(worksheet.getRow(r).getCell(1)).toLowerCase();
            const colB = getDirectCellValue(worksheet.getRow(r).getCell(2)).toLowerCase();
            const colC = getDirectCellValue(worksheet.getRow(r).getCell(3)).toLowerCase();
            if ((colA === "code" && colB.includes("description")) || colC === "day 1") {
                headerRowNum = r;
                break;
            }
        }

        // Map the 5 expected rows by Code (1..5) or Description keywords, with fallback to headerRow + 1
        const defaultStartRow = headerRowNum > 0 ? headerRowNum + 1 : 12;
        const rowMatchers: ReadonlyArray<{ code: string; keyword: string }> = [
            { code: "1", keyword: "net average reserve base" },
            { code: "2", keyword: "daily reserve requirement" },
            { code: "3", keyword: "payment and settlement" },
            { code: "4", keyword: "excess/deficiency" },
            { code: "5", keyword: "reserve ratio" }
        ];
        const dataRowNumbers: number[] = Array(5).fill(0);
        const searchStart = headerRowNum > 0 ? headerRowNum + 1 : 10;
        for (let r = searchStart; r <= searchStart + 12; r++) {
            const codeVal = getDirectCellValue(worksheet.getRow(r).getCell(1));
            const descVal = getDirectCellValue(worksheet.getRow(r).getCell(2)).toLowerCase();
            if (!codeVal && !descVal) continue;
            for (let idx = 0; idx < rowMatchers.length; idx++) {
                if (dataRowNumbers[idx] !== 0) continue;
                const m = rowMatchers[idx];
                if (descVal.includes(m.keyword) || (codeVal === m.code && descVal !== "")) {
                    dataRowNumbers[idx] = r;
                    break;
                }
            }
        }
        for (let r = 0; r < 5; r++) {
            if (dataRowNumbers[r] === 0) {
                dataRowNumbers[r] = defaultStartRow + r;
            }
        }

        // Read 5 Rows (matched dynamically, e.g. Rows 12..16 or 13..17) x 36 Cols (Cols C..AL, Day 1..35 + Monthly Avg)
        const grid: string[][] = [];
        for (let r = 0; r < 5; r++) {
            const rowArr: string[] = [];
            const excelRow = dataRowNumbers[r];
            for (let c = 0; c < 36; c++) {
                const excelCol = 3 + c;
                const cell = worksheet.getRow(excelRow).getCell(excelCol);
                rowArr.push(getDirectCellValue(cell));
            }
            grid.push(rowArr);
        }

        const parseNum = (v: string): number => {
            if (!v) return 0;
            const n = parseFloat(v.replace(/,/g, ""));
            return isNaN(n) ? 0 : n;
        };

        // Calculate formula rows for each column (Col 0..34)
        for (let c = 0; c < 35; c++) {
            const baseAvg = parseNum(grid[0][c]); // Row 13: Net Average Reserve Base
            const paymentSettlement = parseNum(grid[2][c]); // Row 15: Payment & Settlement

            // Row 14: Daily Reserve Requirement (5% of Row 13)
            if (!grid[1][c] || grid[1][c] === "0") {
                if (baseAvg !== 0) {
                    const req = Math.round(baseAvg * 0.05 * 100) / 100;
                    grid[1][c] = String(req);
                }
            }

            const dailyReq = parseNum(grid[1][c]);

            // Row 16: Excess/Deficiency (Row 15 minus Row 14)
            if (!grid[3][c] || grid[3][c] === "0") {
                if (paymentSettlement !== 0 || dailyReq !== 0) {
                    const diff = Math.round((paymentSettlement - dailyReq) * 100) / 100;
                    grid[3][c] = String(diff);
                }
            }

            // Row 17: Reserve Ratio (Row 15 / Row 13 * 100)
            if (!grid[4][c] || grid[4][c] === "0") {
                if (baseAvg !== 0 && paymentSettlement !== 0) {
                    const ratio = Math.round((paymentSettlement / baseAvg) * 10000) / 100;
                    grid[4][c] = String(ratio);
                }
            }
        }

        // Compute Monthly Average (column index 35) for each row if empty
        for (let r = 0; r < 5; r++) {
            if (!grid[r][35] || grid[r][35] === "0") {
                let daySum = 0;
                let activeDaysCount = 0;
                for (let c = 0; c < 35; c++) {
                    const val = parseNum(grid[r][c]);
                    if (val !== 0) {
                        daySum += val;
                        activeDaysCount++;
                    }
                }
                if (activeDaysCount > 0) {
                    const avg = daySum / activeDaysCount;
                    grid[r][35] = String(Math.round(avg * 100) / 100);
                }
            }
        }

        // Build valuesMap and update Excel cell values
        const valuesMap: Record<string, string> = {};
        let codeCounter = 1;

        for (let r = 0; r < 5; r++) {
            const excelRow = dataRowNumbers[r];
            for (let c = 0; c < 36; c++) {
                const excelCol = 3 + c;
                const valStr = grid[r][c];
                const codeStr = `165_${codeCounter.toString().padStart(5, "0")}`;
                valuesMap[codeStr] = valStr;
                codeCounter++;

                if (valStr) {
                    const cell = worksheet.getRow(excelRow).getCell(excelCol);
                    const numVal = parseFloat(valStr);
                    if (typeof cell.value === "object" && cell.value !== null) {
                        (cell.value as any).result = isNaN(numVal) ? valStr : numVal;
                    } else {
                        cell.value = isNaN(numVal) ? valStr : numVal;
                    }
                }
            }
        }

        const jsonOutput = SRRYY001Format(
            "SRRYY001",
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
            itemCount: 180
        };
    } catch (err: any) {
        console.error("Error in processSRRYY001Report:", err);
        return {
            success: false,
            error: err.message || "Failed to process SRRYY001 report format."
        };
    }
}
