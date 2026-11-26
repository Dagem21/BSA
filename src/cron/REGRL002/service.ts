import { createReport, findReports } from "@/dal/mongo/reportdal";
import { ReportDto } from "@/dto/report";
import { Prisma, REGRL002 } from "@/generated/prisma";
import { SystemLogDto } from "@/dto/systemLog";
import { createSystemLog } from "@/dal/mongo/systemLogsdal";
import { findREGRL002DW } from "@/dal/warehouse/REGRL002";
import { createREGRL002s, deleteREGRL002s, findREGRL002s } from "@/dal/sql/REGRL002";
import { populateREGRL002Report } from "@/utils/services/Auto/REGRL002/REGRL002";

export const service = async (
    reportTypeID: string,
    reportID: string,
    reportDate?: Date,
    force: boolean = false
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

        const regrl002DW = await findREGRL002DW(filter);
        let batch: any[] = [];

        const resultSet = regrl002DW?.rows;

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
            const drData: any = { ...row };
            const date = new Date(drData.BUSINESS_DATE);
            const businessDate = new Date(
                Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
            );
            drData.BUSINESS_DATE = businessDate;
            drData.RANGES = drData.RANGES || drData.LOAN_RANGE || "";
            batch.push(drData);
        });

        if (batch.length > 0) {
            await deleteREGRL002s(filter);
            const { created, error } = await createREGRL002s(batch);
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

        const regrl002s: REGRL002[] = (await findREGRL002s(filter)) || [];

        if (regrl002s?.length === 0) {
            log.status = "Failed";
            log.finishedAt = new Date().toISOString();
            log.description = "Data fetch failed from local database.";
            await createSystemLog(log);
            return {
                success: false,
                error: log.description
            };
        }

        const regrl002sFormatted: REGRL002[] = regrl002s.map((row) => {
            row.AMOUNT = row?.AMOUNT
                ? new Prisma.Decimal(parseFloat(row.AMOUNT.toString()) / 1000000)
                : row.AMOUNT;
            return row;
        });

        const { created, fileNameExcel, fileNameJson } =
            await populateREGRL002Report(
                "0000001",
                regrl002sFormatted,
                targetDate,
                targetDate,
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
            endDate: targetDate.toISOString(),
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
