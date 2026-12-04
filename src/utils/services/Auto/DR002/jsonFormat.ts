import { DR002 } from "@/generated/prisma";
import { DR002Format } from "@/utils/services/DR002/jsonFormat";

const REGION_INDEX_MAP: Record<string, number> = {
    "ADDIS ABABA": 0,
    "ADDISABABA": 0,
    "AFAR": 1,
    "AMHARA": 2,
    "BENSHANGUL GUMUZ": 3,
    "BENISHANGUL GUMUZ": 3,
    "BENISHANGUL": 3,
    "BENSHANGUL": 3,
    "B/G": 3,
    "DIRE DAWA": 4,
    "DIREDAWA": 4,
    "D/D": 4,
    "GAMBELLA": 5,
    "GAMBELA": 5,
    "HARARI": 6,
    "HARAR": 6,
    "OROMIYA": 7,
    "OROMIA": 7,
    "SOMALE": 8,
    "SOMALIA": 8,
    "SOMALI": 8,
    "TIGRAY": 9,
    "SIDAMA": 10,
    "SWER": 11,
    "SWERS": 11,
    "CENTAL ETHIOPIA": 12,
    "CENTRAL ETHIOPIA": 12,
    "CERS": 12,
    "SOUTH ETHIOPIA": 13,
    "SERS": 13
};

const DEPOSIT_TYPE_INDEX_MAP: Record<string, number> = {
    "": 0,
    "TOTAL": 0,
    "DEMAND": 1,
    "DEMAND DEPOSIT": 1,
    "DEMAND_DEPOSIT": 1,
    "CURRENT": 1,
    "SAVING": 2,
    "SAVINGS": 2,
    "SAVING DEPOSIT": 2,
    "SAVING_DEPOSIT": 2,
    "TIME": 3,
    "FIXED": 3,
    "TIME DEPOSIT": 3,
    "TIME_DEPOSIT": 3,
    "FIXED DEPOSIT": 3,
    "FIXED_DEPOSIT": 3,
    "URBAN": 4,
    "RURAL": 5
};

const RANGE_INDEX_MAP: Record<string, number> = {
    "LTE_100000": 0,
    "LE_100000": 0,
    "LTE_100,000": 0,
    "<= 100,000": 0,
    "<=100,000": 0,
    "<=100000": 0,
    "<= 100000": 0,
    "<= BIRR 100,000": 0,
    "<=BIRR 100,000": 0,
    "UP TO 100,000": 0,

    "GT_100000_1MILLION": 1,
    "GT_100,000_1MILLION": 1,
    "GT_100000_1M": 1,
    ">BIRR 100,000-1MILLION": 1,
    "> BIRR 100,000-1MILLION": 1,
    "> BIRR 100,000 - 1 MILLION": 1,
    ">100,000 - 1MILLION": 1,
    ">100,000 - 1 MILLION": 1,
    ">100,000-1MILLION": 1,
    "100,000 - 1,000,000": 1,

    "GT_1MILLION": 2,
    "GT_1M": 2,
    "> BIRR 1 MILLION": 2,
    ">BIRR 1 MILLION": 2,
    ">BIRR 1MILLION": 2,
    "> 1 MILLION": 2,
    ">1 MILLION": 2,
    ">1MILLION": 2,
    "> 1,000,000": 2,
    // Roll up finer >1M buckets into "> Birr 1 million" if present
    "GT_1MILLION_5MILLION": 2,
    "GT_5MILLION_10MILLION": 2,
    "GT_10MILLION_50MILLION": 2,
    "GT_50MILLION_100MILLION": 2,
    "GT_100MILLION": 2,

    "TOTAL": 3
};

function normalizeRangeIndex(rawRange: string): number | undefined {
    const key = rawRange.trim().toUpperCase();
    if (RANGE_INDEX_MAP[key] !== undefined) {
        return RANGE_INDEX_MAP[key];
    }
    const compact = key.replace(/\s+/g, "");
    for (const [k, v] of Object.entries(RANGE_INDEX_MAP)) {
        if (k.replace(/\s+/g, "") === compact) {
            return v;
        }
    }
    if (compact.includes("100,000") || compact.includes("100000")) {
        if (compact.includes("1M") || compact.includes("1000000")) {
            return 1;
        }
        return 0;
    }
    if (compact.includes("1MILLION") || compact.includes("1,000,000")) {
        return 2;
    }
    return undefined;
}

function parseCode(codeStr?: string | null): { regIndex?: number; subRowIndex?: number } {
    if (!codeStr) return {};
    const trimmed = codeStr.trim();
    const parts = trimmed.split(".");
    const regNum = parseInt(parts[0], 10);
    if (!isNaN(regNum) && regNum >= 1 && regNum <= 14) {
        const regIndex = regNum - 1;
        let subRowIndex: number | undefined;
        if (parts.length > 1) {
            const subNum = parseInt(parts[1], 10);
            if (!isNaN(subNum) && subNum >= 1 && subNum <= 5) {
                subRowIndex = subNum;
            }
        }
        return { regIndex, subRowIndex };
    }
    return {};
}

export const jsonFormat = async (
    returnKey: string,
    instCode: string,
    finYear: number,
    startDate: string,
    endDate: string,
    rawData: DR002[]
) => {
    // 84 rows (14 regions x 6 sub-rows) x 12 columns grid
    const grid: number[][] = Array.from({ length: 84 }, () => Array(12).fill(0));

    for (const row of rawData) {
        let regIndex: number | undefined;
        let subRowIndex: number | undefined;

        if (row.CODE) {
            const parsed = parseCode(row.CODE);
            regIndex = parsed.regIndex;
            subRowIndex = parsed.subRowIndex;
        }

        if (regIndex === undefined && row.REGION) {
            const normalizedRegion = row.REGION.trim().toUpperCase();
            regIndex = REGION_INDEX_MAP[normalizedRegion];
        }

        if (subRowIndex === undefined) {
            const rawType =
                row.DEPOSIT_TYPE ||
                (row as any).DEP_TYPE ||
                (row as any).TYPE ||
                (row as any).LOAN_TYPE ||
                "";
            const typeKey = rawType.trim().toUpperCase();
            if (typeKey && DEPOSIT_TYPE_INDEX_MAP[typeKey] === undefined) {
                // Skip non-deposit product types if mixed in table
                continue;
            }
            subRowIndex = DEPOSIT_TYPE_INDEX_MAP[typeKey] ?? 0;
        }

        if (regIndex === undefined || regIndex < 0 || regIndex > 13) {
            continue;
        }

        const rawRange =
            row.RANGES ||
            (row as any).DEP_RANGE ||
            (row as any).LOAN_RANGE ||
            (row as any).RANGE ||
            "";
        const rangeIndex = normalizeRangeIndex(rawRange);
        if (rangeIndex === undefined || rangeIndex < 0 || rangeIndex > 3) {
            continue;
        }

        const gridRow = regIndex * 6 + subRowIndex;
        const amt = row.AMOUNT ? parseFloat(row.AMOUNT.toString()) : 0;
        const dep =
            row.NO_DEPOSITOR !== undefined && row.NO_DEPOSITOR !== null
                ? Number(row.NO_DEPOSITOR)
                : (row as any).NO_DEPOSITORS !== undefined && (row as any).NO_DEPOSITORS !== null
                  ? Number((row as any).NO_DEPOSITORS)
                  : (row as any).NO_BORROWER !== undefined && (row as any).NO_BORROWER !== null
                    ? Number((row as any).NO_BORROWER)
                    : 0;
        const acc =
            row.NO_ACCOUNT !== undefined && row.NO_ACCOUNT !== null
                ? Number(row.NO_ACCOUNT)
                : (row as any).NO_ACCOUNTS !== undefined && (row as any).NO_ACCOUNTS !== null
                  ? Number((row as any).NO_ACCOUNTS)
                  : 0;

        grid[gridRow][rangeIndex * 3 + 0] += isNaN(amt) ? 0 : amt;
        grid[gridRow][rangeIndex * 3 + 1] += isNaN(dep) ? 0 : dep;
        grid[gridRow][rangeIndex * 3 + 2] += isNaN(acc) ? 0 : acc;
    }

    // 1. Regional Header Rows (sub-row 0 in each region):
    // If empty/0, evaluate Demand + Saving + Time; if 0, evaluate Urban + Rural
    for (let regIndex = 0; regIndex < 14; regIndex++) {
        const headRowIdx = regIndex * 6;
        const demandRowIdx = headRowIdx + 1;
        const savingRowIdx = headRowIdx + 2;
        const timeRowIdx = headRowIdx + 3;
        const urbanRowIdx = headRowIdx + 4;
        const ruralRowIdx = headRowIdx + 5;

        for (let c = 0; c < 9; c++) {
            if (grid[headRowIdx][c] === 0) {
                const subSum =
                    grid[demandRowIdx][c] +
                    grid[savingRowIdx][c] +
                    grid[timeRowIdx][c];
                if (subSum !== 0) {
                    grid[headRowIdx][c] = subSum;
                } else {
                    const urSum = grid[urbanRowIdx][c] + grid[ruralRowIdx][c];
                    if (urSum !== 0) {
                        grid[headRowIdx][c] = urSum;
                    }
                }
            }
        }
    }

    // 2. Evaluate Range Total Columns (cols 9, 10, 11) for each row
    for (let r = 0; r < 84; r++) {
        const amtSum = grid[r][0] + grid[r][3] + grid[r][6];
        if (amtSum !== 0) grid[r][9] = amtSum;

        const depSum = grid[r][1] + grid[r][4] + grid[r][7];
        if (depSum !== 0) grid[r][10] = depSum;

        const accSum = grid[r][2] + grid[r][5] + grid[r][8];
        if (accSum !== 0) grid[r][11] = accSum;
    }

    // Build valuesMap for DR002_34682..DR002_35689 (1008 items)
    const valuesMap: Record<string, string> = {};
    let codeCounter = 34682;

    for (let r = 0; r < 84; r++) {
        for (let c = 0; c < 12; c++) {
            const codeStr = `DR002_${codeCounter}`;
            codeCounter++;
            const val = grid[r][c];
            valuesMap[codeStr] = val !== 0 ? String(val) : "0";
        }
    }

    // Build Total Deposits row (DR002_35690..DR002_35701, sum of 14 region header rows)
    for (let c = 0; c < 12; c++) {
        const codeStr = `DR002_${codeCounter}`;
        codeCounter++;
        let colSum = 0;
        for (let regIndex = 0; regIndex < 14; regIndex++) {
            colSum += grid[regIndex * 6][c];
        }
        valuesMap[codeStr] = colSum !== 0 ? String(colSum) : "0";
    }

    return DR002Format(
        returnKey,
        instCode,
        finYear,
        startDate,
        endDate,
        valuesMap
    );
};
