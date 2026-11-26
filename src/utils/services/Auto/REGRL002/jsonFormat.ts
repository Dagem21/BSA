import { REGRL002 } from "@/generated/prisma";
import { REGRL002Format } from "@/utils/services/REGRL002/jsonFormat";

const REGION_INDEX_MAP: Record<string, number> = {
    "ADDIS ABABA": 0,
    "ADDISABABA": 0,
    "AFAR": 1,
    "AMHARA": 2,
    "BENSHANGUL GUMUZ": 3,
    "BENISHANGUL": 3,
    "BENSHANGUL": 3,
    "DIRE DAWA": 4,
    "DIREDAWA": 4,
    "GAMBELLA": 5,
    "GAMBELA": 5,
    "HARARI": 6,
    "OROMIYA": 7,
    "OROMIA": 7,
    "SOMALE": 8,
    "SOMALIA": 8,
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

const LOAN_TYPE_INDEX_MAP: Record<string, number> = {
    "": 0,
    "TOTAL": 0,
    "TERM LOAN": 1,
    "TERMLOAN": 1,
    "OVERDRAFT": 2,
    "MERCH. ENT": 3,
    "MERCH ENT": 3,
    "MERCH. LOAN*": 3,
    "MERCH. LOAN": 3,
    "MERCHANT": 3,
    "URBAN": 4,
    "RURAL": 5
};

const RANGE_INDEX_MAP: Record<string, number> = {
    "LTE_100000": 0,
    "<= 100,000": 0,
    "<=100,000": 0,
    "GT_100000_1MILLION": 1,
    ">100,000 - 1MILLION": 1,
    ">100,000 - 1 MILLION": 1,
    "GT_1MILLION_5MILLION": 2,
    ">1 MILLION - 5 MILLION": 2,
    ">1MILLION - 5MILLION": 2,
    "GT_5MILLION_10MILLION": 3,
    ">5MILLION - 10 MILLION": 3,
    ">5 MILLION - 10 MILLION": 3,
    "GT_10MILLION_50MILLION": 4,
    ">10MILLION - 50 MILLION": 4,
    ">10 MILLION - 50 MILLION": 4,
    "GT_50MILLION_100MILLION": 5,
    ">50MILLION -100MILLION": 5,
    ">50MILLION - 100MILLION": 5,
    ">50 MILLION - 100 MILLION": 5,
    "GT_100MILLION": 6,
    ">100 MILLION": 6,
    ">100MILLION": 6
};

function parseCode(codeStr?: string | null): { regIndex?: number; subRowIndex?: number } {
    if (!codeStr) return {};
    const trimmed = codeStr.trim();
    const parts = trimmed.split(".");
    const regNum = parseInt(parts[0], 10);
    if (!isNaN(regNum) && regNum >= 1 && regNum <= 14) {
        const regIndex = regNum - 1;
        let subRowIndex = 0;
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
    rawData: REGRL002[]
) => {
    // 85 rows x 24 columns grid
    const grid: number[][] = Array.from({ length: 85 }, () => Array(24).fill(0));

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
            const loanTypeKey = (row.LOAN_TYPE || "").trim().toUpperCase();
            subRowIndex = LOAN_TYPE_INDEX_MAP[loanTypeKey];
            if (subRowIndex === undefined) subRowIndex = 0;
        }

        if (regIndex === undefined || regIndex < 0 || regIndex > 13) {
            continue;
        }

        const rangeKey = (row.RANGES || (row as any).LOAN_RANGE || "").trim().toUpperCase();
        const rangeIndex = RANGE_INDEX_MAP[rangeKey];
        if (rangeIndex === undefined || rangeIndex < 0 || rangeIndex > 6) {
            continue;
        }

        const gridRow = regIndex * 6 + subRowIndex;
        const amt = row.AMOUNT ? parseFloat(row.AMOUNT.toString()) : 0;
        const bor = row.NO_BORROWER ? Number(row.NO_BORROWER) : 0;
        const acc = row.NO_ACCOUNT ? Number(row.NO_ACCOUNT) : 0;

        grid[gridRow][rangeIndex * 3 + 0] += isNaN(amt) ? 0 : amt;
        grid[gridRow][rangeIndex * 3 + 1] += isNaN(bor) ? 0 : bor;
        grid[gridRow][rangeIndex * 3 + 2] += isNaN(acc) ? 0 : acc;
    }

    // 1. Regional Header Rows (sub-row 0 in each region):
    // If empty/0, evaluate term + od + merch; if 0, evaluate urban + rural
    for (let regIndex = 0; regIndex < 14; regIndex++) {
        const headRowIdx = regIndex * 6;
        const termRowIdx = headRowIdx + 1;
        const odRowIdx = headRowIdx + 2;
        const merchRowIdx = headRowIdx + 3;
        const urbanRowIdx = headRowIdx + 4;
        const ruralRowIdx = headRowIdx + 5;

        for (let c = 0; c < 21; c++) {
            if (grid[headRowIdx][c] === 0) {
                const subSum =
                    grid[termRowIdx][c] +
                    grid[odRowIdx][c] +
                    grid[merchRowIdx][c];
                if (subSum !== 0) {
                    grid[headRowIdx][c] = subSum;
                } else {
                    const urSum =
                        grid[urbanRowIdx][c] +
                        grid[ruralRowIdx][c];
                    if (urSum !== 0) {
                        grid[headRowIdx][c] = urSum;
                    }
                }
            }
        }
    }

    // 2. Evaluate Range Total Columns (cols 21, 22, 23) for each row
    for (let r = 0; r < 85; r++) {
        // Col 21: Amount Total (sum cols 0, 3, 6, 9, 12, 15, 18)
        let amtSum = 0;
        for (let i = 0; i < 7; i++) {
            amtSum += grid[r][i * 3 + 0];
        }
        grid[r][21] = amtSum;

        // Col 22: Borrowers Total (sum cols 1, 4, 7, 10, 13, 16, 19)
        let borSum = 0;
        for (let i = 0; i < 7; i++) {
            borSum += grid[r][i * 3 + 1];
        }
        grid[r][22] = borSum;

        // Col 23: Accounts Total (sum cols 2, 5, 8, 11, 14, 17, 20)
        let accSum = 0;
        for (let i = 0; i < 7; i++) {
            accSum += grid[r][i * 3 + 2];
        }
        grid[r][23] = accSum;
    }

    // 3. Evaluate Total Amount Row (Row 101 in Excel, index 84 in grid)
    for (let c = 0; c < 24; c++) {
        let colSum = 0;
        for (let regIndex = 0; regIndex < 14; regIndex++) {
            const headRowIdx = regIndex * 6;
            colSum += grid[headRowIdx][c];
        }
        grid[84][c] = colSum;
    }

    // Build valuesMap
    const valuesMap: Record<string, string> = {};
    let codeCounter = 48782;

    for (let r = 0; r < 85; r++) {
        for (let c = 0; c < 24; c++) {
            const codeStr = `RL002_${codeCounter}`;
            codeCounter++;
            const val = grid[r][c];
            valuesMap[codeStr] = val !== 0 ? String(val) : "0";
        }
    }

    return REGRL002Format(
        returnKey,
        instCode,
        finYear,
        startDate,
        endDate,
        valuesMap
    );
};

