import { createReport, findReports } from "@/dal/mongo/reportdal";
import { ReportDto } from "@/dto/report";
import { Prisma, DR002 } from "@/generated/prisma";
import { SystemLogDto } from "@/dto/systemLog";
import { createSystemLog } from "@/dal/mongo/systemLogsdal";
import { findDR002DW } from "@/dal/warehouse/DR002";
import { createDR002s, deleteDR002s, findDR002s } from "@/dal/sql/DR002";
import { populateDR002Report } from "@/utils/services/Auto/DR002/DR002";

export const service = async (
    reportTypeID: string,
    reportID: string,
    reportDate?: Date,
    force: boolean = false,
    reportEndDate?: Date
) => {
    const log: SystemLogDto = {
        reportID: reportTypeID,
        startedAt: new Date().toISOString(),
        status: "Running"
    };
    try {
        const targetDate = reportDate ? new Date(reportDate) : new Date();
        if (!reportDate) {
            targetDate.setUTCDate(targetDate.getUTCDate() - 1);
        }
        targetDate.setUTCHours(0, 0, 0, 0);

        const endTargetDate = reportEndDate ? new Date(reportEndDate) : new Date(targetDate);
        endTargetDate.setUTCHours(0, 0, 0, 0);

        const filter: any = { BUSINESS_DATE: targetDate.toISOString() };

        if (!force) {
            const pendingReport = await findReports({
                reportType: reportTypeID,
                startDate: targetDate.toISOString(),
                status: { $in: ["Pending", "Approved", "Submitted"] }
            });

            if (pendingReport && pendingReport.total > 0) {
                log.status = "Failed";
                log.finishedAt = new Date().toISOString();
                log.description = "Report already generated for this date.";
                await createSystemLog(log);
                return {
                    success: false,
                    error: "Report already generated for this date.",
                    report: pendingReport.reports[0]
                };
            }
        }

        const dr002DW = await findDR002DW(filter);
        const batch: Prisma.DR002CreateManyInput[] = [];

        const resultSet = dr002DW?.rows;

        if (!resultSet) {
            log.status = "Failed";
            log.finishedAt = new Date().toISOString();
            log.description =
                "Data fetch failed from Oracle Data Warehouse. No rows returned.";
            await createSystemLog(log);
            return {
                success: false,
                error: "Data fetch failed from Oracle Data Warehouse. Please verify connection and configuration."
            };
        }

        resultSet.forEach((row: any) => {
            const date = new Date(row.BUSINESS_DATE || targetDate);
            const businessDate = new Date(
                Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
            );
            const loadTs = row.LOAD_TIMESTAMP ? new Date(row.LOAD_TIMESTAMP) : null;

            const rawAmount =
                row.AMOUNT !== undefined && row.AMOUNT !== null
                    ? Number(row.AMOUNT)
                    : 0;
            const rawDep =
                row.NO_DEPOSITOR !== undefined && row.NO_DEPOSITOR !== null
                    ? Number(row.NO_DEPOSITOR)
                    : row.NO_DEPOSITORS !== undefined && row.NO_DEPOSITORS !== null
                      ? Number(row.NO_DEPOSITORS)
                      : row.NO_BORROWER !== undefined && row.NO_BORROWER !== null
                        ? Number(row.NO_BORROWER)
                        : 0;
            const rawAcc =
                row.NO_ACCOUNT !== undefined && row.NO_ACCOUNT !== null
                    ? Number(row.NO_ACCOUNT)
                    : row.NO_ACCOUNTS !== undefined && row.NO_ACCOUNTS !== null
                      ? Number(row.NO_ACCOUNTS)
                      : 0;

            batch.push({
                BUSINESS_DATE: businessDate,
                CODE: row.CODE ? String(row.CODE) : null,
                REGION: row.REGION ? String(row.REGION) : null,
                DEPOSIT_TYPE:
                    row.DEPOSIT_TYPE ??
                    row.DEP_TYPE ??
                    row.TYPE ??
                    row.LOAN_TYPE ??
                    null,
                RANGES: String(
                    row.RANGES ||
                        row.DEP_RANGE ||
                        row.LOAN_RANGE ||
                        row.RANGE ||
                        ""
                ),
                AMOUNT: isNaN(rawAmount) ? 0 : rawAmount,
                NO_DEPOSITOR: isNaN(rawDep) ? 0 : rawDep,
                NO_ACCOUNT: isNaN(rawAcc) ? 0 : rawAcc,
                LOAD_TIMESTAMP:
                    loadTs && !isNaN(loadTs.getTime()) ? loadTs : null
            });
        });

        if (batch.length > 0) {
            await deleteDR002s(filter);
            const { created, error } = await createDR002s(batch);
            if (!created || error) {
                log.status = "Failed";
                log.finishedAt = new Date().toISOString();
                log.description = error || "Failed to save to local database.";
                await createSystemLog(log);
                return {
                    success: false,
                    error: log.description
                };
            }
        } else {
            log.status = "Failed";
            log.finishedAt = new Date().toISOString();
            log.description =
                `No data found in Oracle Data Warehouse for business date ${targetDate.toISOString().slice(0, 10)}.`;
            await createSystemLog(log);
            return {
                success: false,
                error: log.description
            };
        }

        const dr002s: DR002[] = (await findDR002s(filter)) || [];

        if (dr002s?.length === 0) {
            log.status = "Failed";
            log.finishedAt = new Date().toISOString();
            log.description = "Data fetch failed from local database.";
            await createSystemLog(log);
            return {
                success: false,
                error: log.description
            };
        }

        const dr002sFormatted: DR002[] = dr002s.map((row) => {
            row.AMOUNT = row?.AMOUNT
                ? new Prisma.Decimal(parseFloat(row.AMOUNT.toString()) / 1000000)
                : row.AMOUNT;
            return row;
        });

        const { created, fileNameExcel, fileNameJson } =
            await populateDR002Report(
                "0000001",
                dr002sFormatted,
                targetDate,
                endTargetDate,
                reportID
            );

        if (!created) {
            log.status = "Failed";
            log.finishedAt = new Date().toISOString();
            log.description = "Report generation failed.";
            await createSystemLog(log);
            return {
                success: false,
                error: "Report generation failed."
            };
        }

        const reportingDate = new Date();
        reportingDate.setUTCHours(0, 0, 0, 0);

        const newReport: ReportDto = {
            file: fileNameExcel,
            json: fileNameJson,
            startDate: targetDate.toISOString(),
            endDate: endTargetDate.toISOString(),
            reportingDate: reportingDate.toISOString(),
            reportType: reportTypeID,
            status: "Pending",
            createdBy: "system"
        };

        const { created: reportCreated } = await createReport(newReport);
        if (reportCreated) {
            log.status = "Success";
            log.finishedAt = new Date().toISOString();
            log.description = "Report generated.";
            await createSystemLog(log);
            return {
                success: true,
                report: reportCreated
            };
        }

        return {
            success: false,
            error: "Failed to save report record."
        };
    } catch (error: any) {
        log.status = "Failed";
        log.finishedAt = new Date().toISOString();
        log.description = error.message || "Unknown error.";
        await createSystemLog(log);
        return {
            success: false,
            error: error.message || "Unknown error."
        };
    }
};
