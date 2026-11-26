import dotenv from "dotenv";
dotenv.config({ path: [".env.development", ".env.local", ".env"] });

import { findREGRL002DW } from "./src/dal/warehouse/REGRL002";
import { populateREGRL002Report } from "./src/utils/services/Auto/REGRL002/REGRL002";
import { jsonFormat } from "./src/utils/services/Auto/REGRL002/jsonFormat";
import { toExcel } from "./src/utils/services/REGRL002/REGRL002";
import path from "path";
import fs from "fs";

async function main() {
    console.log("=== Testing LOAN_RAN & REGRL002 Automation ===");

    // 1. Test fetching from Oracle Data Warehouse
    console.log("\n1. Testing Oracle DW connection and query...");
    let oracleRows: any[] = [];
    try {
        const testDate = process.argv[2] || "2026-10-18";
        console.log(`Querying Oracle DW for BUSINESS_DATE = ${testDate}...`);
        const result = await findREGRL002DW({ BUSINESS_DATE: testDate });
        if (result && Array.isArray(result.rows) && result.rows.length > 0) {
            console.log(`✅ Oracle DW fetched ${result.rows.length} rows successfully!`);
            oracleRows = result.rows;
        } else {
            console.log("⚠️ No rows returned from Oracle DW for that date or Oracle DW is offline.");
        }
    } catch (e: any) {
        console.log("⚠️ Oracle query encountered:", e.message);
    }

    // 2. If Oracle DW has no rows or is unreachable, use sample data from user prompt to verify formatting
    if (oracleRows.length === 0) {
        console.log("\nUsing sample Oracle DW records to verify report generation...");
        oracleRows = [
            {
                BUSINESS_DATE: new Date("2026-10-18"),
                CODE: "1.5",
                REGION: "ADDIS ABABA",
                LOAN_TYPE: "RURAL",
                RANGES: "GT_10MILLION_50MILLION",
                AMOUNT: 15250000, // 15.25 million
                NO_BORROWER: 3,
                NO_ACCOUNT: 3
            },
            {
                BUSINESS_DATE: new Date("2026-10-18"),
                CODE: "8.2",
                REGION: "OROMIYA",
                LOAN_TYPE: "Overdraft",
                RANGES: "GT_5MILLION_10MILLION",
                AMOUNT: 168936947.58, // 168.94 million
                NO_BORROWER: 21,
                NO_ACCOUNT: 21
            },
            {
                BUSINESS_DATE: new Date("2026-10-18"),
                CODE: "10",
                REGION: "TIGRAY",
                LOAN_TYPE: null,
                RANGES: "GT_100000_1MILLION",
                AMOUNT: 1385918028.68, // 1385.92 million
                NO_BORROWER: 2729,
                NO_ACCOUNT: 2872
            }
        ];
    }

    // Convert raw AMOUNT to Millions of ETB (as done in cron service)
    const formattedRows = oracleRows.map((r: any) => ({
        ...r,
        AMOUNT: r.AMOUNT ? r.AMOUNT / 1000000 : 0
    }));

    // 3. Test Report Generation (JSON & Excel)
    console.log("\n2. Generating report files (JSON and Excel)...");
    const testDate = new Date("2026-10-18T00:00:00");
    const reportRes = await populateREGRL002Report(
        "0000001",
        formattedRows,
        testDate,
        testDate,
        "LOAN_RAN & REGRL002"
    );

    if (reportRes.created) {
        console.log("✅ Report generated successfully!");
        console.log("   - Excel file:", reportRes.fileNameExcel);
        console.log("   - JSON file:", reportRes.fileNameJson);

        const jsonFullPath = path.join(process.cwd(), "reports", "json", reportRes.fileNameJson);
        const excelFullPath = path.join(process.cwd(), "reports", "excel", reportRes.fileNameExcel);

        console.log("   - JSON exists on disk:", fs.existsSync(jsonFullPath));
        console.log("   - Excel exists on disk:", fs.existsSync(excelFullPath));

        const jsonContent = JSON.parse(fs.readFileSync(jsonFullPath, "utf8"));
        console.log("   - Total return items:", jsonContent.ReturnItemsList.length);
        const emptyItems = jsonContent.ReturnItemsList.filter((it: any) => it.Value === "");
        console.log("   - Items with empty string value:", emptyItems.length, "(Should be 0, all defaulted to '0')");
    } else {
        console.error("❌ Failed to generate report.");
    }

    console.log("\n=== Test Complete ===");
}

main().catch(console.error);
