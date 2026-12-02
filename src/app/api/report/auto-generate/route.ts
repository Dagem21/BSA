import { findReportType } from "@/dal/mongo/reportTypedal";
import { getService } from "@/cron/serviceMap";
import { verifyUserAuth } from "@/utils/authHelper";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await verifyUserAuth();
        const body = await request.json();
        const { reportTypeId, startDate, endDate, force } = body;

        if (!reportTypeId) {
            return NextResponse.json(
                { error: "Report Type is required." },
                { status: 400 }
            );
        }

        const reportType = await findReportType(reportTypeId);
        if (!reportType) {
            return NextResponse.json(
                { error: "Report Type not found in database." },
                { status: 400 }
            );
        }

        const service = getService(reportType.reportId || "");
        if (!service) {
            return NextResponse.json(
                {
                    error: `No automated database generator registered for report: ${reportType.reportId}`
                },
                { status: 400 }
            );
        }

        const targetDate = startDate ? new Date(startDate) : new Date();
        const targetEndDate = endDate ? new Date(endDate) : undefined;

        const result = await service(
            reportType._id?.toString(),
            reportType.reportId,
            targetDate,
            force !== undefined ? force : true,
            targetEndDate
        );

        if (result && result.success && result.report) {
            return NextResponse.json(
                {
                    message: "Report generated successfully from database.",
                    report: result.report
                },
                { status: 200 }
            );
        }

        return NextResponse.json(
            {
                error: result?.error || "Failed to generate report from database."
            },
            { status: 400 }
        );
    } catch (error: any) {
        console.error("Error in auto-generate route:", error);
        return NextResponse.json(
            { error: error.message || "An unexpected error occurred." },
            { status: error.message === "Unauthorized" ? 401 : 500 }
        );
    }
}

