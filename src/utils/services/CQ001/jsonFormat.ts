export interface CQ001Item {
    Code: string;
    Value: string;
    _description: string;
    _dataType?: string;
    _required?: boolean;
}

export interface CQ001JsonData {
    ReturnKey: string;
    InstCode: string;
    FinYear: number;
    StartDate: string;
    EndDate: string;
    ReturnItemsList: CQ001Item[];
}

export const CQ001_REGIONS = [
    "A/A",
    "Afar",
    "Amhara",
    "B/G",
    "CERS",
    "D/D",
    "Gambella",
    "Harari",
    "Oromia",
    "SERS",
    "Sidama",
    "Somali",
    "SWERS",
    "Tigray",
    "Not Specified",
    "Total"
] as const;

export interface CQ001RowDefinition {
    rowNumber: number;
    prefix: string;
    label: string;
    section: string;
    isTotal: boolean;
    sumOfRows?: number[];
    codes: string[];
}

export interface CQ001ItemMeta {
    code: string;
    desc: string;
    prefix: string;
    label: string;
    row: number;
    col: number;
    region: string;
    section: string;
    isTotal: boolean;
}

interface RawRowSpec {
    rowNumber: number;
    prefix: string;
    label: string;
    section: string;
    isTotal?: boolean;
    sumOfRows?: number[];
}

const DEMOGRAPHIC_BREAKDOWN: Array<{
    key: string;
    label: string;
    offset: number;
    isTotal?: boolean;
}> = [
    { key: "MALE", label: "Male", offset: 0 },
    { key: "FEMALE", label: "Female", offset: 1 },
    { key: "BUSINESS", label: "Business/Enterprise", offset: 2 },
    { key: "NON_BUSINESS", label: "Non-Business Entity", offset: 3 },
    { key: "NOT_SPECIFIED", label: "Not Specified", offset: 4 },
    { key: "TOTAL", label: "Total", offset: 5, isTotal: true }
];

const AGE_BREAKDOWN: Array<{
    key: string;
    label: string;
    offset: number;
    isTotal?: boolean;
}> = [
    { key: "LT18", label: "Age_<18", offset: 0 },
    { key: "18_35", label: "Age_18-35", offset: 1 },
    { key: "36_60", label: "Age_36-60", offset: 2 },
    { key: "GT60", label: "Age_>60", offset: 3 },
    { key: "NOT_SPECIFIED", label: "Age_Not Specified", offset: 4 },
    { key: "TOTAL", label: "Age_Total", offset: 5, isTotal: true }
];

const LOCATION_BREAKDOWN: Array<{
    key: string;
    label: string;
    offset: number;
    isTotal?: boolean;
}> = [
    { key: "REGIONAL_CAPITAL", label: "Regional Capital / Chartered City", offset: 0 },
    { key: "OTHER_URBAN", label: "Other Urban Centres (Towns)", offset: 1 },
    { key: "RURAL", label: "Rural Areas and Other Localities", offset: 2 },
    { key: "TOTAL", label: "Location_Total", offset: 3, isTotal: true }
];

const PURPOSE_BREAKDOWN: Array<{
    key: string;
    label: string;
    offset: number;
    isTotal?: boolean;
}> = [
    { key: "PERSONAL_CONSUMPTION", label: "Personal Consumption", offset: 0 },
    { key: "BUSINESS_FINANCING", label: "Business Financing", offset: 1 },
    { key: "OTHER", label: "Other", offset: 2 },
    { key: "TOTAL", label: "Total", offset: 3, isTotal: true }
];

const TENOR_BREAKDOWN: Array<{
    key: string;
    label: string;
    offset: number;
    isTotal?: boolean;
}> = [
    { key: "1_DAY", label: "1-day", offset: 0 },
    { key: "2_15_DAYS", label: "2-15 days", offset: 1 },
    { key: "16_30_DAYS", label: "16-30 days", offset: 2 },
    { key: "31_60_DAYS", label: "31-60 days", offset: 3 },
    { key: "61_180_DAYS", label: "61-180 days", offset: 4 },
    { key: "181_365_DAYS", label: "181-365 days", offset: 5 },
    { key: "GT_365_DAYS", label: ">365 days", offset: 6 },
    { key: "TOTAL", label: "Total", offset: 7, isTotal: true }
];

const CLASSIFICATION_GROUPS: Array<{
    key: string;
    label: string;
    startOffset: number;
}> = [
    { key: "PASS", label: "Pass", startOffset: 0 },
    { key: "SPECIAL_MENTION", label: "Special Mention", startOffset: 6 },
    { key: "SUBSTANDARD", label: "Substandard", startOffset: 12 },
    { key: "DOUBTFUL", label: "Doubtful", startOffset: 18 },
    { key: "LOSS", label: "Loss", startOffset: 24 }
];

function buildDemographicRows(
    startRow: number,
    basePrefix: string,
    totalPrefix: string,
    section: string,
    labelPrefix = ""
): RawRowSpec[] {
    return DEMOGRAPHIC_BREAKDOWN.map((item) => ({
        rowNumber: startRow + item.offset,
        prefix: item.isTotal ? totalPrefix : `${basePrefix}_${item.key}`,
        label: item.isTotal ? "Total" : `${labelPrefix}${item.label}`,
        section,
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal
            ? [startRow, startRow + 1, startRow + 2, startRow + 3, startRow + 4]
            : undefined
    }));
}

function buildClassificationRows(
    startRow: number,
    basePrefix: string,
    section: string
): RawRowSpec[] {
    const rows: RawRowSpec[] = [];
    const subTotalRows: number[] = [];

    for (const grp of CLASSIFICATION_GROUPS) {
        const grpStart = startRow + grp.startOffset;
        subTotalRows.push(grpStart + 5);
        for (const item of DEMOGRAPHIC_BREAKDOWN) {
            rows.push({
                rowNumber: grpStart + item.offset,
                prefix: `${basePrefix}_${grp.key}_${item.key}`,
                label: `${grp.label} – ${item.label}`,
                section,
                isTotal: Boolean(item.isTotal),
                sumOfRows: item.isTotal
                    ? [grpStart, grpStart + 1, grpStart + 2, grpStart + 3, grpStart + 4]
                    : undefined
            });
        }
    }

    rows.push({
        rowNumber: startRow + 30,
        prefix: `${basePrefix}_TOTAL`,
        label: "Total",
        section,
        isTotal: true,
        sumOfRows: subTotalRows
    });

    return rows;
}

const RAW_ROW_SPECS: RawRowSpec[] = [
    // 1. Conventional Credit Accounts (Rows 7..12)
    ...buildDemographicRows(
        7,
        "CREDIT_CONV_ACC_TOTAL",
        "CREDIT_CONV_ACC_TOTAL",
        "Credit Accounts",
        "Total_"
    ),
    // 2. Credit Accounts by Age Group (Rows 14..19)
    ...AGE_BREAKDOWN.map((item) => ({
        rowNumber: 14 + item.offset,
        prefix: `CREDIT_CONV_ACC_AGE_${item.key}`,
        label: item.label,
        section: "Credit Accounts_by Age Group",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [14, 15, 16, 17, 18] : undefined
    })),
    // 3. Credit Accounts by Location (Rows 21..24)
    ...LOCATION_BREAKDOWN.map((item) => ({
        rowNumber: 21 + item.offset,
        prefix: `CREDIT_CONV_ACC_LOC_${item.key}`,
        label: item.label,
        section: "Credit Accounts_by Location",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [21, 22, 23] : undefined
    })),
    // 4. Unique Borrowers (Rows 26..31)
    ...buildDemographicRows(
        26,
        "CREDIT_CONV_UNIQUE_BORR",
        "CREDIT_CONV_UNIQUE_BORR_TOTAL",
        "Unique Borrowers",
        "Total_"
    ),
    // 5. Loan and Advance Outstanding Balance (ETB) (Rows 33..38)
    ...buildDemographicRows(
        33,
        "CREDIT_CONV_OUTSTANDING",
        "CREDIT_CONV_OUTSTANDING_TOTAL",
        "Loan and Advance Outstanding Balance (ETB)"
    ),
    // 6. Loan and Advance Aggregate Disbursement (ETB) (Rows 40..45)
    ...buildDemographicRows(
        40,
        "CREDIT_CONV_DISBURSEMENT",
        "CREDIT_CONV_DISBURSEMENT_TOTAL",
        "Loan and Advance Aggregate Disbursement (ETB)"
    ),
    // 7. Digital Credit Loans Disbursed (Rows 47..52)
    ...buildDemographicRows(
        47,
        "CREDIT_DIG_ACC_TOTAL",
        "CREDIT_DIG_ACC_TOTAL",
        "Digital Credit Loans Disbursed",
        "Total_"
    ),
    // 8. Digital Credit Loans Disbursed by Age Group (Rows 54..59)
    ...AGE_BREAKDOWN.map((item) => ({
        rowNumber: 54 + item.offset,
        prefix: `CREDIT_DIG_ACC_AGE_${item.key}`,
        label: item.label,
        section: "Digital Credit Loans Disbursed_by Age Group",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [54, 55, 56, 57, 58] : undefined
    })),
    // 9. Digital Credit Loans Disbursed by Location (Rows 61..64)
    ...LOCATION_BREAKDOWN.map((item) => ({
        rowNumber: 61 + item.offset,
        prefix: `CREDIT_DIG_ACC_LOC_${item.key}`,
        label: item.label,
        section: "Digital Credit Loans Disbursed_by Location",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [61, 62, 63] : undefined
    })),
    // 10. Digital Credit Unique Borrowers (Rows 66..71)
    ...buildDemographicRows(
        66,
        "CREDIT_DIG_UNIQUE_BORR",
        "CREDIT_DIG_UNIQUE_BORR_TOTAL",
        "Digital Credit Unique Borrowers",
        "Total_"
    ),
    // 11. Digital Credit Account Outstanding Balance (ETB) (Rows 73..78)
    ...buildDemographicRows(
        73,
        "CREDIT_DIG_OUTSTANDING",
        "CREDIT_DIG_OUTSTANDING_TOTAL",
        "Digital Credit Account Outstanding Balance (ETB)"
    ),
    // 12. Digital Credit Aggregate Disbursement (ETB) (Rows 80..85)
    ...buildDemographicRows(
        80,
        "CREDIT_DIG_DISBURSEMENT",
        "CREDIT_DIG_DISBURSEMENT_TOTAL",
        "Digital Credit Aggregate Disbursement (ETB)"
    ),
    // 13. Digital Credit Purpose of the Loan (ETB) (Rows 87..90)
    ...PURPOSE_BREAKDOWN.map((item) => ({
        rowNumber: 87 + item.offset,
        prefix: `CREDIT_DIG_PURPOSE_ETB_${item.key}`,
        label: item.label,
        section: "Digital Credit Purpose of the Loan (ETB)",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [87, 88, 89] : undefined
    })),
    // 14. Digital Credit Purpose of the Loan (Borrowers) (Rows 92..95)
    ...PURPOSE_BREAKDOWN.map((item) => ({
        rowNumber: 92 + item.offset,
        prefix: `CREDIT_DIG_PURPOSE_BORR_${item.key}`,
        label: item.isTotal ? "Total (sum of categories)" : item.label,
        section: "Digital Credit Purpose of the Loan (Borrowers)",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [92, 93, 94] : undefined
    })),
    // 15. Digital Credit Loan Tenor by Number of Loans Disbursed (Rows 97..104)
    ...TENOR_BREAKDOWN.map((item) => ({
        rowNumber: 97 + item.offset,
        prefix: `CREDIT_DIG_TENOR_LOANS_${item.key}`,
        label: item.label,
        section: "Digital Credit Loan Tenor by Number of Loans",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [97, 98, 99, 100, 101, 102, 103] : undefined
    })),
    // 16. Digital Credit Loan Tenor by Outstanding Balance (ETB) (Rows 106..113)
    ...TENOR_BREAKDOWN.map((item) => ({
        rowNumber: 106 + item.offset,
        prefix: `CREDIT_DIG_TENOR_OUTSTANDING_${item.key}`,
        label: item.label,
        section: "Digital Credit Loan Tenor by Outstanding Balance (ETB)",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [106, 107, 108, 109, 110, 111, 112] : undefined
    })),
    // 17. Digital Credit Loan Tenor by Aggregate Disbursement (ETB) (Rows 115..122)
    ...TENOR_BREAKDOWN.map((item) => ({
        rowNumber: 115 + item.offset,
        prefix: `CREDIT_DIG_TENOR_DISBURSEMENT_${item.key}`,
        label: item.label,
        section: "Digital Credit Loan Tenor by Aggregate Disbursement (ETB)",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [115, 116, 117, 118, 119, 120, 121] : undefined
    })),
    // 18. Digital Credit Loan Tenor by Number of Borrowers (Rows 124..131)
    ...TENOR_BREAKDOWN.map((item) => ({
        rowNumber: 124 + item.offset,
        prefix: `CREDIT_DIG_TENOR_BORR_${item.key}`,
        label: item.isTotal ? "Total (sum of categories)" : item.label,
        section: "Digital Credit Loan Tenor by Number of Borrowers",
        isTotal: Boolean(item.isTotal),
        sumOfRows: item.isTotal ? [124, 125, 126, 127, 128, 129, 130] : undefined
    })),
    // 19. Digital Credit Loan Classification Outstanding Balance (ETB) (Rows 133..163)
    ...buildClassificationRows(
        133,
        "CREDIT_DIG_CLASS_OUTSTANDING",
        "Digital Credit Loan Classification Outstanding Balance (ETB)"
    ),
    // 20. Digital Credit Loan Classification Number of Accounts (Rows 165..195)
    ...buildClassificationRows(
        165,
        "CREDIT_DIG_CLASS_ACC",
        "Digital Credit Loan Classification Number of Accounts"
    )
];

export const CQ001_DESCRIPTIONS: CQ001ItemMeta[] = [];
export const CQ001_ROW_CODE_MAPPING: CQ001RowDefinition[] = [];
export const CQ001_SECTIONS: string[] = [];

let codeSeq = 1;
for (const spec of RAW_ROW_SPECS) {
    if (!CQ001_SECTIONS.includes(spec.section)) {
        CQ001_SECTIONS.push(spec.section);
    }
    const rowCodes: string[] = [];
    for (let cIdx = 0; cIdx < CQ001_REGIONS.length; cIdx++) {
        const region = CQ001_REGIONS[cIdx];
        const code = `CQ001_${String(codeSeq).padStart(5, "0")}`;
        codeSeq++;
        rowCodes.push(code);

        CQ001_DESCRIPTIONS.push({
            code,
            desc: `${spec.prefix}_${region}`,
            prefix: spec.prefix,
            label: spec.label,
            row: spec.rowNumber,
            col: cIdx + 2, // B=2 .. Q=17
            region,
            section: spec.section,
            isTotal: Boolean(spec.isTotal || region === "Total")
        });
    }

    CQ001_ROW_CODE_MAPPING.push({
        rowNumber: spec.rowNumber,
        prefix: spec.prefix,
        label: spec.label,
        section: spec.section,
        isTotal: Boolean(spec.isTotal),
        sumOfRows: spec.sumOfRows,
        codes: rowCodes
    });
}

export function CQ001Format(
    returnKey: string,
    instCode: string,
    finYear: number,
    startDate: string,
    endDate: string,
    valuesMap: Record<string, string>
): CQ001JsonData {
    return {
        ReturnKey: returnKey || "IF1CQ001",
        InstCode: instCode || "0000001",
        FinYear: Number(finYear) || new Date().getFullYear(),
        StartDate: startDate,
        EndDate: endDate,
        ReturnItemsList: CQ001_DESCRIPTIONS.map((item) => ({
            Code: item.code,
            Value:
                valuesMap[item.code] !== undefined && valuesMap[item.code] !== ""
                    ? valuesMap[item.code]
                    : "0",
            _description: item.desc,
            _dataType: "NUMERIC",
            _required: false
        }))
    };
}
