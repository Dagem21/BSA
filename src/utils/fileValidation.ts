import * as XLSX from "xlsx";

const REQUIRED_CELL_CHECKS: Array<{
    cell: string;
    expected: string;
    exactMatch?: boolean;
}> = [
    { cell: "B8", expected: "Instiution Code" },
    { cell: "B5", expected: "Instiution Code" },
    { cell: "B9", expected: "Financial Year" },
    { cell: "B10", expected: "Start Date" },
    { cell: "B11", expected: "End Date" },
    { cell: "A8", expected: "Instiution Code", exactMatch: true }
];

const REQUIRED_VALUE_CHECKS: Array<{
    cell: string;
    expected?: string;
    exactMatch?: boolean;
}> = [
    { cell: "C8", expected: "0000001", exactMatch: true },
    { cell: "C9" },
    { cell: "C10" },
    { cell: "C11" }
];

export interface StructuralValidationResult {
    isValid: boolean;
    errorMessage?: string;
}

export async function validateTemplate(
    fileInput: File | Buffer | string,
    expectedReportId?: string
): Promise<StructuralValidationResult> {
    try {
        let arrayBuffer: ArrayBuffer | Uint8Array | Buffer;
        if (typeof fileInput === "string") {
            if (typeof window !== "undefined") {
                return {
                    isValid: false,
                    errorMessage: "File path strings are not supported in browser environment."
                };
            }
            // Dynamically load fs in Node environment to avoid client bundle issues
            const fs = eval("require")("fs");
            arrayBuffer = fs.readFileSync(fileInput);
        } else if (Buffer.isBuffer(fileInput)) {
            arrayBuffer = fileInput;
        } else if (fileInput && typeof fileInput === "object" && "arrayBuffer" in fileInput) {
            arrayBuffer = await fileInput.arrayBuffer();
        } else {
            return {
                isValid: false,
                errorMessage: "Invalid file input provided for template validation."
            };
        }
        const workbook: XLSX.WorkBook = XLSX.read(arrayBuffer, {
            type: "array"
        });

        if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
            return {
                isValid: false,
                errorMessage: "Uploaded Excel file contains no worksheets."
            };
        }

        let EXPECTED_SHEET_NAME = workbook.SheetNames[0];
        if (expectedReportId) {
            const clean = expectedReportId.toUpperCase();
            if (clean.includes("LB002") || clean.includes("BOR_TEN_PER")) {
                const found = workbook.SheetNames.find((s) => {
                    const sl = s.toLowerCase();
                    return (
                        sl.includes("single borrower") ||
                        sl.includes("lb002") ||
                        sl.includes("bor_ten_per")
                    );
                });
                if (found) EXPECTED_SHEET_NAME = found;
            } else if (clean.includes("MB001")) {
                const found = workbook.SheetNames.find((s) => {
                    const sl = s.toLowerCase();
                    return (
                        sl.includes("mb001") ||
                        sl.includes("nbe") ||
                        sl.includes("balance sheet")
                    );
                });
                if (found) EXPECTED_SHEET_NAME = found;
            } else if (clean.includes("IFD001") || clean.includes("1IFD001")) {
                const found = workbook.SheetNames.find((s) => {
                    const sl = s.toLowerCase();
                    return (
                        sl.includes("ifb user file") ||
                        sl.includes("ifd001") ||
                        sl.includes("1ifd001")
                    );
                });
                if (found) EXPECTED_SHEET_NAME = found;
            } else if (clean.includes("CQ001") || clean.includes("IF1CQ001")) {
                const found = workbook.SheetNames.find((s) => {
                    const sl = s.toLowerCase();
                    return (
                        sl.includes("con credit user file") ||
                        sl.includes("cq001") ||
                        sl.includes("if1cq001")
                    );
                });
                if (found) EXPECTED_SHEET_NAME = found;
            } else if (
                clean.includes("TXN001") ||
                /(?:^|[^A-Z0-9])N001(?:[^A-Z0-9]|$)/.test(clean)
            ) {
                const found = workbook.SheetNames.find((s) => {
                    const sl = s.toLowerCase();
                    return (
                        sl.includes("transaction user file") ||
                        sl.includes("txn001") ||
                        /(?:^|[^a-z0-9])n001(?:[^a-z0-9]|$)/.test(sl)
                    );
                });
                if (found) EXPECTED_SHEET_NAME = found;
            }
        }

        const worksheet: XLSX.WorkSheet = workbook.Sheets[EXPECTED_SHEET_NAME];
        if (!worksheet) {
            return {
                isValid: false,
                errorMessage: `Worksheet "${EXPECTED_SHEET_NAME}" not found.`
            };
        }

        const getCellText = (cellAddress: string): string => {
            const cell: XLSX.CellObject | undefined = worksheet[cellAddress];
            return cell && cell.v !== undefined ? String(cell.v).trim() : "";
        };

        const codeA1 = getCellText("A1").toUpperCase();
        const headerRow4 = getCellText("A4").toLowerCase();
        const headerRow14 = getCellText("B14").toLowerCase();

        // If specific report ID validation requested
        if (expectedReportId) {
            const cleanId = expectedReportId.toUpperCase();
            if (cleanId.includes("NN001") || cleanId.includes("NACNN001")) {
                const isNN001 =
                    codeA1.includes("NACNN001") ||
                    codeA1.includes("NN001") ||
                    headerRow4.includes("non-accrual") ||
                    headerRow14.includes("counterparty");
                if (!isNN001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact NN001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("OL001") ||
                cleanId.includes("COL_ACQ_18M_OL001")
            ) {
                const isOL001 =
                    codeA1.includes("COL_ACQ_18M_OL001") ||
                    codeA1.includes("OL001") ||
                    headerRow4.includes("collateralized properties") ||
                    headerRow14.includes("name of borrower");
                if (!isOL001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact OL001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("MA001") ||
                cleanId.includes("NBE_MAT_ANL_MA001")
            ) {
                const isMA001 =
                    codeA1.includes("NBE_MAT_ANL_MA001") ||
                    codeA1.includes("MA001") ||
                    headerRow4.includes("maturity of assets");
                if (!isMA001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact MA001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("MK001") ||
                cleanId.includes("KEY BALANCE SHEET")
            ) {
                const isMK001 =
                    codeA1.includes("MK001") ||
                    codeA1.includes("KEY BALANCE SHEET") ||
                    headerRow4.includes("key balance sheet");
                if (!isMK001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact MK001 Excel template file."
                    };
                }
            } else if (cleanId.includes("KK001") || cleanId.includes("M_CC")) {
                const isKK001 =
                    codeA1.includes("KK001") ||
                    codeA1.includes("M_CC") ||
                    headerRow4.includes("capital adequacy");
                if (!isKK001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact KK001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("RL002") ||
                cleanId.includes("REGRL002") ||
                cleanId.includes("LOAN_RAN")
            ) {
                const isRL002 =
                    codeA1.includes("RL002") ||
                    codeA1.includes("REGRL002") ||
                    codeA1.includes("LOAN_RAN") ||
                    headerRow4.includes("range and region");
                if (!isRL002) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact REGRL002 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("MD002") ||
                cleanId.includes("CDBY") ||
                cleanId.includes("SECTOR AND REG")
            ) {
                const isMD002 =
                    codeA1.includes("MD002") ||
                    codeA1.includes("CDBY") ||
                    headerRow4.includes("deposits by sector and region");
                if (!isMD002) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact MD002 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("DPWADP001") ||
                cleanId.includes("DPW")
            ) {
                const isDPWADP001 =
                    codeA1.includes("DPWADP001") ||
                    headerRow4.includes("interest-free banks") ||
                    headerRow4.includes("deposit profit rates");
                if (!isDPWADP001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact DPWADP001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("MWAC001") ||
                cleanId.includes("LCMWAC001") ||
                cleanId.includes("WALIR")
            ) {
                const isMWAC001 =
                    codeA1.includes("MWAC001") ||
                    codeA1.includes("LCMWAC001") ||
                    headerRow4.includes("conventional banks") ||
                    headerRow4.includes(
                        "weighted average lending interest rates"
                    );
                if (!isMWAC001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact MWAC001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("13002") ||
                cleanId.includes("BSD_LOAN_PART13002")
            ) {
                const is13002 =
                    codeA1.includes("13002") ||
                    codeA1.includes("BSD_LOAN_PART13002") ||
                    headerRow4.includes("related party") ||
                    headerRow4.includes("related party transactions");
                if (!is13002) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact 13002 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("LB002") ||
                cleanId.includes("BOR_TEN_PER_LB002")
            ) {
                const checkSheetForLB002 = (ws: XLSX.WorkSheet, sheetName: string) => {
                    const sLower = sheetName.toLowerCase().trim();
                    if (
                        sLower.includes("single borrower") ||
                        sLower.includes("lb002") ||
                        sLower.includes("bor_ten_per") ||
                        sLower.includes("large exposure")
                    ) {
                        return true;
                    }
                    const cols = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"];
                    let hasCounterparty = false;
                    let hasExposureOrLimit = false;

                    for (let r = 1; r <= 20; r++) {
                        for (const col of cols) {
                            const cell = ws[`${col}${r}`];
                            if (cell && cell.v !== undefined) {
                                const txt = String(cell.v).toLowerCase().trim();
                                if (
                                    txt.includes("lb002") ||
                                    txt.includes("bor_ten_per") ||
                                    txt.includes("large exposure") ||
                                    txt.includes("large exposures") ||
                                    txt.includes("exceed ten percent") ||
                                    txt.includes("exceeding ten percent") ||
                                    txt.includes("single borrower")
                                ) {
                                    return true;
                                }
                                if (txt.includes("counterparty")) {
                                    hasCounterparty = true;
                                }
                                if (
                                    txt.includes("approved limit") ||
                                    txt.includes("type of exposure") ||
                                    txt.includes("sector of exposure") ||
                                    txt.includes("total capital") ||
                                    txt.includes("percent of total capital") ||
                                    txt.includes("outstanding balance")
                                ) {
                                    hasExposureOrLimit = true;
                                }
                            }
                        }
                    }
                    return hasCounterparty && hasExposureOrLimit;
                };

                const isLB002 =
                    codeA1.includes("LB002") ||
                    codeA1.includes("BOR_TEN_PER_LB002") ||
                    headerRow4.includes("large exposures") ||
                    headerRow4.includes("exceed ten percent") ||
                    workbook.SheetNames.some((sName) => {
                        const ws = workbook.Sheets[sName];
                        return ws ? checkSheetForLB002(ws, sName) : false;
                    });

                if (!isLB002) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact LB002 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("MB001")
            ) {
                const isMB001 =
                    codeA1.includes("MB001") ||
                    headerRow4.includes("monthly balance sheet") ||
                    headerRow4.includes("monthy balance sheet") ||
                    headerRow4.includes("balance sheet") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("MB001");
                if (!isMB001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact MB001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("LP001") ||
                cleanId.includes("LOAN_CLA&PROV_LP001")
            ) {
                const isLP001 =
                    codeA1.includes("LP001") ||
                    codeA1.includes("LOAN_CLA&PROV_LP001") ||
                    headerRow4.includes("loan classification") ||
                    headerRow4.includes("provisioning");
                if (!isLP001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact LP001 Excel template file."
                    };
                }
            } else if (cleanId.includes("SRR")) {
                const isSRR =
                    codeA1.includes("SRR") ||
                    getCellText("A2").toLowerCase().includes("statutory reserve") ||
                    getCellText("A3").toLowerCase().includes("statutory reserve") ||
                    headerRow4.includes("statutory reserve");
                if (!isSRR) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact SRRYY001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("RB001") ||
                cleanId.includes("RESERVE BASE")
            ) {
                const isRB001 =
                    codeA1.includes("RB001") ||
                    codeA1.includes("RESERVE BASE") ||
                    headerRow4.includes("reserve base");
                if (!isRB001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact RB001 Excel template file."
                    };
                }
            } else if (cleanId.includes("ZS001")) {
                const isZS001 =
                    codeA1.includes("ZS001") ||
                    codeA1.includes("LSR") ||
                    getCellText("A17")
                        .toLowerCase()
                        .includes("net current liabilities") ||
                    getCellText("B9").toLowerCase().includes("instiution");
                if (!isZS001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact ZS001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("GS001") ||
                cleanId.includes("DIGITAL SAVING")
            ) {
                const isGS001 =
                    codeA1.includes("GS001") ||
                    codeA1.includes("DIGITAL SAVING") ||
                    headerRow4.includes("digital saving") ||
                    getCellText("A14").toLowerCase().includes("demand") ||
                    getCellText("B14").toLowerCase().includes("demand");
                if (!isGS001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact GS001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("DR002") ||
                cleanId.includes("DEP_RAN")
            ) {
                const isDR002 =
                    codeA1.includes("DR002") ||
                    codeA1.includes("DEP_RAN") ||
                    headerRow4.includes("deposit by range") ||
                    getCellText("A14").toLowerCase().includes("addis ababa") ||
                    getCellText("B14").toLowerCase().includes("addis ababa");
                if (!isDR002) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact DR002 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("DS003") ||
                cleanId.includes("DEP_SEC")
            ) {
                const isDS003 =
                    codeA1.includes("DS003") ||
                    codeA1.includes("DEP_SEC") ||
                    headerRow4.includes("deposit by sector") ||
                    getCellText("A14").toLowerCase().includes("addis ababa") ||
                    getCellText("B14").toLowerCase().includes("addis ababa");
                if (!isDS003) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact DS003 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("ID002") ||
                cleanId.includes("INT_FRE_RAN")
            ) {
                const isID002 =
                    codeA1.includes("ID002") ||
                    codeA1.includes("INT_FRE_RAN") ||
                    headerRow4.includes("interest free") ||
                    getCellText("A14").toLowerCase().includes("addis ababa") ||
                    getCellText("B14").toLowerCase().includes("addis ababa");
                if (!isID002) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact ID002 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("RI003") ||
                cleanId.includes("INT_FRE_SEC")
            ) {
                const isRI003 =
                    codeA1.includes("RI003") ||
                    codeA1.includes("INT_FRE_SEC") ||
                    headerRow4.includes("interest free") ||
                    getCellText("A15").toLowerCase().includes("addis ababa") ||
                    getCellText("B15").toLowerCase().includes("addis ababa");
                if (!isRI003) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact RI003 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("BP001") ||
                cleanId.includes("DP001") ||
                cleanId.includes("INT_FRE_SP")
            ) {
                const isBP001 =
                    codeA1.includes("BP001") ||
                    codeA1.includes("INT_FRE_SP_BP001") ||
                    headerRow4.includes(
                        "interest free banking service profit and loss"
                    ) ||
                    headerRow4.includes("statement of profit or loss");
                if (!isBP001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact BP001 Excel template file."
                    };
                }
            } else if (cleanId.includes("QC001") || cleanId.includes("CAP_ADQ_CAP")) {
                const isQC001 =
                    codeA1.includes("QC001") ||
                    codeA1.includes("CAP_ADQ_CAP") ||
                    headerRow4.includes("capital components") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("QC001");
                if (!isQC001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact QC001 (Capital Components) Excel template file."
                    };
                }
            } else if (cleanId.includes("QO001") || cleanId.includes("CAP_ADQ_OFB")) {
                const isQO001 =
                    codeA1.includes("QO001") ||
                    codeA1.includes("CAP_ADQ_OFB") ||
                    headerRow4.includes("off-balance sheet") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("QO001");
                if (!isQO001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact QO001 (Off-Balance Sheet) Excel template file."
                    };
                }
            } else if (cleanId.includes("QI001") || cleanId.includes("CAP_ADQ_ITEM")) {
                const isQI001 =
                    codeA1.includes("QI001") ||
                    codeA1.includes("CAP_ADQ_ITEM") ||
                    headerRow4.includes("on balance sheet") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("QI001");
                if (!isQI001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact QI001 (On-Balance Sheet) Excel template file."
                    };
                }
            } else if (cleanId.includes("TB001") || cleanId.includes("TOP_20_BOR")) {
                const isTB001 =
                    codeA1.includes("TB001") ||
                    codeA1.includes("TOP_20_BOR") ||
                    headerRow4.includes("borrowers") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("TB001");
                if (!isTB001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact TB001 Excel template file."
                    };
                }
            } else if (cleanId.includes("TN001") || cleanId.includes("TOP_20_NPL")) {
                const isTN001 =
                    codeA1.includes("TN001") ||
                    codeA1.includes("TOP_20_NPL") ||
                    headerRow4.includes("non-performing") ||
                    headerRow4.includes("npl") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("TN001");
                if (!isTN001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact TN001 Excel template file."
                    };
                }
            } else if (cleanId.includes("BA001") || cleanId.includes("BRE_INCO")) {
                const isBA001 =
                    codeA1.includes("BA001") ||
                    codeA1.includes("BRE_INCO") ||
                    headerRow4.includes("income") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("BA001");
                if (!isBA001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact BA001 Excel template file."
                    };
                }
            } else if (cleanId.includes("BE001") || cleanId.includes("BRE_EXPE")) {
                const isBE001 =
                    codeA1.includes("BE001") ||
                    codeA1.includes("BRE_EXPE") ||
                    headerRow4.includes("expense") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("BE001");
                if (!isBE001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact BE001 Excel template file."
                    };
                }
            } else if (cleanId.includes("FABS001") || cleanId.includes("FASDBSFABS001")) {
                const isFABS001 =
                    codeA1.includes("FABS001") ||
                    codeA1.includes("FASDBSFABS001") ||
                    headerRow4.includes("balance sheet") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("BSD USER");
                if (!isFABS001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact FABS001 Excel template file."
                    };
                }
            } else if (cleanId.includes("ANARN001") || cleanId.includes("NON-ACCRUAL") || cleanId.includes("NON_ACCRUAL")) {
                const isANARN001 =
                    codeA1.includes("ANARN001") ||
                    headerRow4.includes("re-categorized") ||
                    headerRow4.includes("non-accrual") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("ANARN001");
                if (!isANARN001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact ANARN001 Excel template file."
                    };
                }
            } else if (cleanId.includes("FO002") || cleanId.includes("FRA_OUT")) {
                const isFO002 =
                    codeA1.includes("FO002") ||
                    codeA1.includes("FRA_OUT") ||
                    headerRow4.includes("fraud") ||
                    headerRow4.includes("quarterly summary report on fraud") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("FO002") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("FRA_OUT");
                if (!isFO002) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact FO002 Excel template file."
                    };
                }
            } else if (cleanId.includes("2C001") || cleanId.includes("QCR2C001") || cleanId.includes("CREDIT RISK")) {
                const is2C001 =
                    codeA1.includes("2C001") ||
                    codeA1.includes("QCR2C001") ||
                    headerRow4.includes("credit risk") ||
                    headerRow4.includes("capital requirement for credit") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("CREDIT RISK") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("2C001");
                if (!is2C001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact 2C001 Excel template file."
                    };
                }
            } else if (cleanId.includes("6F001") || cleanId.includes("DF001") || cleanId.includes("MFER6F001") || cleanId.includes("MARKET RISK")) {
                const is6F001 =
                    codeA1.includes("6F001") ||
                    codeA1.includes("DF001") ||
                    codeA1.includes("MFER6F001") ||
                    headerRow4.includes("foreign exchange risk") ||
                    headerRow4.includes("market foreign exchange") ||
                    headerRow4.includes("capital requirement for market") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("MARKET RISK") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("6F001");
                if (!is6F001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact 6F001 / DF001 Excel template file."
                    };
                }
            } else if (cleanId.includes("5C001") || cleanId.includes("MCR5C001") || cleanId.includes("COMMODIT")) {
                const is5C001 =
                    codeA1.includes("5C001") ||
                    codeA1.includes("MCR5C001") ||
                    headerRow4.includes("commodity risk") ||
                    headerRow4.includes("commodity position") ||
                    headerRow4.includes("capital requirement for market commodity") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("COMMODIT") ||
                    EXPECTED_SHEET_NAME.toUpperCase().includes("5C001");
                if (!is5C001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact 5C001 Excel template file."
                    };
                }
            } else if (cleanId.includes("IFD001") || cleanId.includes("1IFD001")) {
                const isIFD001 =
                    codeA1.includes("1IFD001") ||
                    codeA1.includes("IFD001") ||
                    EXPECTED_SHEET_NAME.toLowerCase().includes("ifb user file") ||
                    getCellText("D3").toUpperCase().includes("INTEREST-FREE BANKING") ||
                    getCellText("B1").toUpperCase().includes("INSTITUTION CODE");
                if (!isIFD001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact IFD001 Excel template file."
                    };
                }
            } else if (cleanId.includes("CQ001") || cleanId.includes("IF1CQ001")) {
                const isCQ001 =
                    codeA1.includes("IF1CQ001") ||
                    codeA1.includes("CQ001") ||
                    EXPECTED_SHEET_NAME.toLowerCase().includes("con credit user file") ||
                    getCellText("D3").toUpperCase().includes("CONVENTIONAL & DIGITAL CREDIT") ||
                    getCellText("A5").toUpperCase().includes("CREDIT REPORTING INDICATOR");
                if (!isCQ001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact CQ001 Excel template file."
                    };
                }
            } else if (
                cleanId.includes("TXN001") ||
                /(?:^|[^A-Z0-9])N001(?:[^A-Z0-9]|$)/.test(cleanId)
            ) {
                const isN001 =
                    codeA1.includes("TXN001") ||
                    /(?:^|[^A-Z0-9])N001(?:[^A-Z0-9]|$)/.test(codeA1) ||
                    EXPECTED_SHEET_NAME.toLowerCase().includes("transaction user file") ||
                    getCellText("D3").toUpperCase().includes("DIGITAL & TRADITIONAL TRANSACTION") ||
                    getCellText("A5").toUpperCase().includes("PAYMENT CHANNEL");
                if (!isN001) {
                    return {
                        isValid: false,
                        errorMessage:
                            "This is not the exact N001 Excel template file."
                    };
                }
            }
        }

        // Check if file matches OP001 layout (B8: Instiution Code) or ZS001 layout (B9: Instiution code)
        const isOP001 =
            getCellText("B8").toLowerCase().includes("instiution") ||
            getCellText("B8").toLowerCase().includes("institution");
        const isZS001 =
            getCellText("B9").toLowerCase().includes("instiution") ||
            getCellText("B9").toLowerCase().includes("institution");
        const isNN001Header =
            getCellText("A8").toLowerCase().includes("instiution") ||
            getCellText("A8").toLowerCase().includes("institution") ||
            codeA1.includes("NACNN001");
        const isLB002Header =
            (expectedReportId &&
                (expectedReportId.toUpperCase().includes("LB002") ||
                    expectedReportId.toUpperCase().includes("BOR_TEN_PER"))) ||
            getCellText("B5").toLowerCase().includes("instiution") ||
            getCellText("B5").toLowerCase().includes("institution");
        const isIFD001Header =
            (expectedReportId &&
                (expectedReportId.toUpperCase().includes("IFD001") ||
                    expectedReportId.toUpperCase().includes("1IFD001"))) ||
            getCellText("B1").toLowerCase().includes("institution") ||
            getCellText("B1").toLowerCase().includes("instiution") ||
            codeA1.includes("1IFD001") ||
            codeA1.includes("IFD001");
        const isSRRHeader =
            (expectedReportId &&
                expectedReportId.toUpperCase().includes("SRR")) ||
            codeA1.includes("SRR") ||
            getCellText("A6").toLowerCase().includes("institution") ||
            getCellText("A6").toLowerCase().includes("instiution") ||
            getCellText("A7").toLowerCase().includes("institution") ||
            getCellText("A7").toLowerCase().includes("instiution");

        if (!isOP001 && !isZS001 && !isNN001Header && !isLB002Header && !isIFD001Header && !isSRRHeader) {
            // Flexible check: ensure at least one institution code label exists
            const hasHeader = REQUIRED_CELL_CHECKS.some((check) =>
                getCellText(check.cell).toLowerCase().includes("instiution")
            );
            if (
                !hasHeader &&
                getCellText("B9") === "" &&
                getCellText("B8") === "" &&
                getCellText("A8") === ""
            ) {
                return {
                    isValid: false,
                    errorMessage:
                        "Template structure mismatch. Expected Institution Code header."
                };
            }
        }

        return { isValid: true };
    } catch (err: unknown) {
        return {
            isValid: false,
            errorMessage:
                "Unable to parse file. Please upload a valid Excel template."
        };
    }
}
