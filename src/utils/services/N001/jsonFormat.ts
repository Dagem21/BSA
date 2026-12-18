export interface N001Item {
    Code: string;
    Value: string;
    _description: string;
    _dataType: string;
    _required: boolean;
}

export interface N001JsonData {
    ReturnKey: string;
    InstCode: string;
    FinYear: number;
    StartDate: string;
    EndDate: string;
    ReturnItemsList: N001Item[];
}

export const N001_REGIONS = [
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

export type N001Region = (typeof N001_REGIONS)[number];

export type N001MetricGroup =
    | "Demographic Number"
    | "Demographic Value"
    | "Location Number"
    | "Location Value";

export interface N001RowDefinition {
    rowNumber: number;
    channel: string;
    channelCode: string;
    metricGroup: N001MetricGroup;
    section: string;
    label: string;
    prefix: string;
    codes: string[];
    isTotal: boolean;
    childRows?: number[];
}

export interface N001ItemMeta {
    code: string;
    description: string;
    rowNumber: number;
    region: N001Region;
}

interface RawRowSpec {
    rowNumber: number;
    channel: string;
    channelCode: string;
    metricGroup: N001MetricGroup;
    section: string;
    label: string;
    prefix: string;
    isTotal: boolean;
    childRows?: number[];
}

interface ChannelBlockConfig {
    channel: string;
    channelCode: string;
    startRow: number;
    hasDemographic: boolean;
    hasLocation: boolean;
}

const DEMOGRAPHIC_BREAKDOWN: ReadonlyArray<{
    suffix: string;
    label: string;
    isTotal?: boolean;
}> = [
    { suffix: "MALE", label: "Male" },
    { suffix: "FEMALE", label: "Female" },
    { suffix: "BUSINESS", label: "Business" },
    { suffix: "NON_BUSINESS", label: "Non-Business" },
    { suffix: "NOT_SPECIFIED", label: "Not Specified" },
    { suffix: "TOTAL", label: "Total", isTotal: true }
];

const LOCATION_BREAKDOWN: ReadonlyArray<{
    suffix: string;
    label: string;
    isTotal?: boolean;
}> = [
    { suffix: "LOC_REGIONAL_CAPITAL", label: "Regional Capital" },
    { suffix: "LOC_OTHER_URBAN", label: "Other Urban" },
    { suffix: "LOC_RURAL", label: "Rural" },
    { suffix: "LOC_TOTAL", label: "Total", isTotal: true }
];

// Matches templates/N001.xlsx rows 6..235 sequentially
const CHANNEL_BLOCKS: ReadonlyArray<ChannelBlockConfig> = [
    {
        channel: "Branch (Over-the-Counter)",
        channelCode: "BR",
        startRow: 6,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "Agent Banking",
        channelCode: "AG",
        startRow: 30,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "Debit Card",
        channelCode: "DC",
        startRow: 54,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "Credit Card",
        channelCode: "CC",
        startRow: 78,
        hasDemographic: true,
        hasLocation: false
    },
    {
        channel: "Prepaid Card",
        channelCode: "PC",
        startRow: 92,
        hasDemographic: true,
        hasLocation: false
    },
    {
        channel: "ATM",
        channelCode: "ATM",
        startRow: 106,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "POS",
        channelCode: "POS",
        startRow: 130,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "Mobile Money",
        channelCode: "MM",
        startRow: 154,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "Mobile Banking",
        channelCode: "MB",
        startRow: 178,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "Internet Banking",
        channelCode: "IB",
        startRow: 202,
        hasDemographic: true,
        hasLocation: true
    },
    {
        channel: "QR Code",
        channelCode: "QR",
        startRow: 226,
        hasDemographic: false,
        hasLocation: true
    }
];

function appendBreakdownBlock(
    specs: RawRowSpec[],
    channel: string,
    channelCode: string,
    metric: "NUM" | "VAL",
    metricGroup: N001MetricGroup,
    section: string,
    headerRow: number,
    breakdown: ReadonlyArray<{ suffix: string; label: string; isTotal?: boolean }>
): number {
    const firstDataRow = headerRow + 1;
    const leafCount = breakdown.length - 1;
    const childRows = Array.from({ length: leafCount }, (_, idx) => firstDataRow + idx);

    for (let i = 0; i < breakdown.length; i++) {
        const entry = breakdown[i];
        const rowNumber = firstDataRow + i;
        specs.push({
            rowNumber,
            channel,
            channelCode,
            metricGroup,
            section,
            label: entry.label,
            prefix: `${channelCode}_${metric}_${entry.suffix}`,
            isTotal: Boolean(entry.isTotal),
            childRows: entry.isTotal ? childRows : undefined
        });
    }

    return firstDataRow + breakdown.length;
}

function buildRowSpecs(): RawRowSpec[] {
    const specs: RawRowSpec[] = [];

    for (const cfg of CHANNEL_BLOCKS) {
        let cursor = cfg.startRow;

        if (cfg.hasDemographic) {
            cursor = appendBreakdownBlock(
                specs,
                cfg.channel,
                cfg.channelCode,
                "NUM",
                "Demographic Number",
                `${cfg.channel} — Number of Transactions (Gender / Entity)`,
                cursor,
                DEMOGRAPHIC_BREAKDOWN
            );
            cursor = appendBreakdownBlock(
                specs,
                cfg.channel,
                cfg.channelCode,
                "VAL",
                "Demographic Value",
                `${cfg.channel} — Value of Transactions (Gender / Entity)`,
                cursor,
                DEMOGRAPHIC_BREAKDOWN
            );
        }

        if (cfg.hasLocation) {
            cursor = appendBreakdownBlock(
                specs,
                cfg.channel,
                cfg.channelCode,
                "NUM",
                "Location Number",
                `${cfg.channel} — Number of Transactions (Location)`,
                cursor,
                LOCATION_BREAKDOWN
            );
            appendBreakdownBlock(
                specs,
                cfg.channel,
                cfg.channelCode,
                "VAL",
                "Location Value",
                `${cfg.channel} — Value of Transactions (Location)`,
                cursor,
                LOCATION_BREAKDOWN
            );
        }
    }

    return specs;
}

const RAW_ROW_SPECS: RawRowSpec[] = buildRowSpecs();

export const N001_DESCRIPTIONS: N001ItemMeta[] = [];
export const N001_ROW_CODE_MAPPING: N001RowDefinition[] = [];
export const N001_SECTIONS: string[] = [];
export const N001_CHANNELS: string[] = [];

let codeSeq = 1;
for (const spec of RAW_ROW_SPECS) {
    if (!N001_SECTIONS.includes(spec.section)) {
        N001_SECTIONS.push(spec.section);
    }
    if (!N001_CHANNELS.includes(spec.channel)) {
        N001_CHANNELS.push(spec.channel);
    }
    const rowCodes: string[] = [];
    for (let cIdx = 0; cIdx < N001_REGIONS.length; cIdx++) {
        const region = N001_REGIONS[cIdx];
        const code = `N001_${String(codeSeq).padStart(5, "0")}`;
        const description = `${spec.prefix}_${region}`;
        rowCodes.push(code);

        N001_DESCRIPTIONS.push({
            code,
            description,
            rowNumber: spec.rowNumber,
            region
        });
        codeSeq++;
    }

    N001_ROW_CODE_MAPPING.push({
        rowNumber: spec.rowNumber,
        channel: spec.channel,
        channelCode: spec.channelCode,
        metricGroup: spec.metricGroup,
        section: spec.section,
        label: spec.label,
        prefix: spec.prefix,
        codes: rowCodes,
        isTotal: spec.isTotal,
        childRows: spec.childRows
    });
}

export function N001Format(
    returnKey: string = "TXN001",
    instCode: string = "0000001",
    finYear: number = 2026,
    startDate: string = "2026-07-01T00:00:00",
    endDate: string = "2026-09-30T00:00:00",
    valuesMap: Record<string, string | number> = {}
): N001JsonData {
    return {
        ReturnKey: returnKey || "TXN001",
        InstCode: instCode || "0000001",
        FinYear: Number(finYear) || 2026,
        StartDate: startDate,
        EndDate: endDate,
        ReturnItemsList: N001_DESCRIPTIONS.map((item) => ({
            Code: item.code,
            Value:
                valuesMap[item.code] !== undefined && valuesMap[item.code] !== null
                    ? String(valuesMap[item.code])
                    : "",
            _description: item.description,
            _dataType: "NUMERIC",
            _required: false
        }))
    };
}
