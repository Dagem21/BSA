"use client";

import React, { useEffect } from "react";
import { BP001ExcelView } from "@/components/ReportViews/bp001-excel-view";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import useApiFetch from "@/hooks/useAPIFetch";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import { ReportTypeDto } from "@/dto/reportType";
import { OP001ExcelView } from "@/components/ReportViews/op001-excel-view";
import { LB002ExcelView } from "@/components/ReportViews/lb002-excel-view";
import { BD001ExcelView } from "@/components/ReportViews/bd001-excel-view";
import { EP001ExcelView } from "@/components/ReportViews/ep001-excel-view";
import { LA001ExcelView } from "@/components/ReportViews/la001-excel-view";
import { RWW002ExcelView } from "@/components/ReportViews/rww002-excel-view";
import { WAADIR001ExcelView } from "@/components/ReportViews/waadir001-excel-view";
import { PART13002ExcelView } from "@/components/ReportViews/part13002-excel-view";
import { DPWADP001ExcelView } from "@/components/ReportViews/dpwadp001-excel-view";
import { FB001ExcelView } from "@/components/ReportViews/fb001-excel-view";
import { KK001ExcelView } from "@/components/ReportViews/kk001-excel-view";
import { MA001ExcelView } from "@/components/ReportViews/ma001-excel-view";
import { MB001ExcelView } from "@/components/ReportViews/mb001-excel-view";
import { MD002ExcelView } from "@/components/ReportViews/md002-excel-view";
import { MK001ExcelView } from "@/components/ReportViews/mk001-excel-view";
import { MWAC001ExcelView } from "@/components/ReportViews/mwac001-excel-view";
import { MWAL001ExcelView } from "@/components/ReportViews/mwal001-excel-view";
import { NN001ExcelView } from "@/components/ReportViews/nn001-excel-view";
import { OL001ExcelView } from "@/components/ReportViews/ol001-excel-view";
import { RB001ExcelView } from "@/components/ReportViews/rb001-excel-view";
import { REGRL002ExcelView } from "@/components/ReportViews/regrl002-excel-view";
import { SRRYY001ExcelView } from "@/components/ReportViews/srryy001-excel-view";
import { ZS001ExcelView } from "@/components/ReportViews/zs001-excel-view";
import { GS001ExcelView } from "@/components/ReportViews/gs001-excel-view";
import { DR002ExcelView } from "@/components/ReportViews/dr002-excel-view";
import { DS003ExcelView } from "@/components/ReportViews/ds003-excel-view";
import { ID002ExcelView } from "@/components/ReportViews/id002-excel-view";
import { RI003ExcelView } from "@/components/ReportViews/ri003-excel-view";
import { RA002ExcelView } from "@/components/ReportViews/ra002-excel-view";
import { SE002ExcelView } from "@/components/ReportViews/se002-excel-view";
import { NE001ExcelView } from "@/components/ReportViews/ne001-excel-view";
import { MR001ExcelView } from "@/components/ReportViews/mr001-excel-view";
import { XW002ExcelView } from "@/components/ReportViews/xw002-excel-view";
import { BS001ExcelView } from "@/components/ReportViews/bs001-excel-view";
import { PL001ExcelView } from "@/components/ReportViews/pl001-excel-view";
import { QC001ExcelView } from "@/components/ReportViews/qc001-excel-view";
import { QO001ExcelView } from "@/components/ReportViews/qo001-excel-view";
import { QI001ExcelView } from "@/components/ReportViews/qi001-excel-view";
import { AL001ExcelView } from "@/components/ReportViews/al001-excel-view";
import { SD01001ExcelView } from "@/components/ReportViews/sd01001-excel-view";
import { MP003ExcelView } from "@/components/ReportViews/mp003-excel-view";
import { LP001ExcelView } from "@/components/ReportViews/lp001-excel-view";
import { FABS001ExcelView } from "@/components/ReportViews/fabs001-excel-view";
import { C2001ExcelView } from "@/components/ReportViews/c2001-excel-view";
import { DF001ExcelView } from "@/components/ReportViews/df001-excel-view";
import { C5001ExcelView } from "@/components/ReportViews/c5001-excel-view";
import { IFD001ExcelView } from "@/components/ReportViews/ifd001-excel-view";
import { CQ001ExcelView } from "@/components/ReportViews/cq001-excel-view";
import { N001ExcelView } from "@/components/ReportViews/n001-excel-view";

export default function Details() {
    const searchParams = useSearchParams();
    const reportID = searchParams.get("reportid");

    const { data: dataReportTypes, isLoading: isLoadingReportTypes } =
        useApiFetch({
            url: "/api/reporttype",
            method: "GET"
        });

    const { data, fetchData, isLoading, errors } = useApiFetch(
        {
            url: "/api/report",
            method: "GET"
        },
        false
    );

    useEffect(() => {
        if (reportID) {
            fetchData({
                params: { reportID }
            });
        }
    }, [reportID]);

    useEffect(() => {
        if (!isLoading && errors?.details) {
            toast.error(errors.details?.response?.data?.error);
        }
    }, [isLoading, errors]);

    const loadView = (report: any) => {
        if (!report) return null;

        const reportTypeId =
            typeof report.reportType === "object"
                ? report.reportType?._id || report.reportType?.id
                : report.reportType;

        const reportType = dataReportTypes?.reportTypes?.find(
            (rt: any) =>
                String(rt._id) === String(reportTypeId) ||
                String(rt.id) === String(reportTypeId) ||
                rt.reportId === reportTypeId
        );

        const reportTypeName = (
            reportType?.reportId ||
            (typeof report.reportType === "object"
                ? report.reportType?.reportId
                : "") ||
            (typeof report.reportType === "string" ? report.reportType : "")
        )
            .toString()
            .trim();

        const upperName = (
            reportTypeName ||
            report.returnKey ||
            report.json ||
            ""
        ).toUpperCase();

        if (upperName.includes("NN001") || upperName.includes("NACNN001")) {
            return <NN001ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("FABS001") || upperName.includes("FASDBS")) {
            return <FABS001ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("2C001") || upperName.includes("QCR2C001") || upperName.includes("C2001")) {
            return <C2001ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("6F001") || upperName.includes("DF001") || upperName.includes("MFER6F001")) {
            return <DF001ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("5C001") || upperName.includes("MCR5C001") || upperName.includes("COMMODIT")) {
            return <C5001ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("MB001")) {
            return <MB001ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("DR002") || upperName.includes("DEP_RAN")) {
            return <DR002ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("DS003") || upperName.includes("DEP_SEC")) {
            return <DS003ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("ID002") || upperName.includes("INT_FRE_RAN")) {
            return <ID002ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("RI003") || upperName.includes("INT_FRE_SEC")) {
            return <RI003ExcelView activeFileName={report.json} />;
        }

        if (upperName.includes("CQ001") || upperName.includes("IF1CQ001")) {
            return <CQ001ExcelView activeFileName={report.json} />;
        }

        if (
            upperName.includes("TXN001") ||
            /(?:^|[^A-Z0-9])N001(?:[^A-Z0-9]|$)/.test(upperName)
        ) {
            return <N001ExcelView activeFileName={report.json} />;
        }

        switch (reportTypeName) {
            case "BD_L&A_BD001":
                return <BD001ExcelView activeFileName={report.json} />;
            case "INT_FRE_SP_BP001":
                return <BP001ExcelView activeFileName={report.json} />;
            case "DPWADP001":
                return <DPWADP001ExcelView activeFileName={report.json} />;
            case "LOA_PORT_EP001":
                return <EP001ExcelView activeFileName={report.json} />;
            case "INT_FRE_BS_FB001":
                return <FB001ExcelView activeFileName={report.json} />;
            case "M_CC-On & OffKK001":
                return <KK001ExcelView activeFileName={report.json} />;
            case "LOA_ADV_OUT_LA001":
                return <LA001ExcelView activeFileName={report.json} />;
            case "BOR_TEN_PER_LB002":
                return <LB002ExcelView activeFileName={report.json} />;
            case "LOAN_CLA&PROV_LP001":
            case "LP001":
                return <LP001ExcelView activeFileName={report.json} />;
            case "NBE_MAT_ANL_MA001":
                return <MA001ExcelView activeFileName={report.json} />;
            case "MB001":
            case "MB001MB001":
                return <MB001ExcelView activeFileName={report.json} />;
            case "CDby Sector and RegMD002":
                return <MD002ExcelView activeFileName={report.json} />;
            case "Key Balance SheetMK001":
                return <MK001ExcelView activeFileName={report.json} />;
            case "LCMWAC001":
                return <MWAC001ExcelView activeFileName={report.json} />;
            case "IFBLCMWAL001":
                return <MWAL001ExcelView activeFileName={report.json} />;
            case "NACNN001":
            case "NN001":
            case "NAC NN001":
                return <NN001ExcelView activeFileName={report.json} />;
            case "COL_ACQ_18M_OL001":
                return <OL001ExcelView activeFileName={report.json} />;
            case "SINGLE CURRENCYOP001":
                return <OP001ExcelView activeFileName={report.json} />;
            case "BSD_LOAN_PART13002":
                return <PART13002ExcelView activeFileName={report.json} />;
            case "Reserve BaseRB001":
                return <RB001ExcelView activeFileName={report.json} />;
            case "LOAN_RAN & REGRL002":
            case "LOAN_RAN&REGRL002":
            case "REGRL002":
                return <REGRL002ExcelView activeFileName={report.json} />;
            case "IFB_LON_R & RWW002":
                return <RWW002ExcelView activeFileName={report.json} />;
            case "SRRYY001":
                return <SRRYY001ExcelView activeFileName={report.json} />;
            case "WAADIR001":
                return <WAADIR001ExcelView activeFileName={report.json} />;
            case "LSR-Statutory ZS001":
                return <ZS001ExcelView activeFileName={report.json} />;
            case "Digital SavingGS001":
                return <GS001ExcelView activeFileName={report.json} />;
            case "DEP_RAN&REG_DR002":
                return <DR002ExcelView activeFileName={report.json} />;
            case "DEP_SEC&REG_DS003":
                return <DS003ExcelView activeFileName={report.json} />;
            case "INT_FRE_RANID002":
                return <ID002ExcelView activeFileName={report.json} />;
            case "INT_FRE_SECRI003":
                return <RI003ExcelView activeFileName={report.json} />;
            case "LOAN_RAN&REG_RA002":
                return <RA002ExcelView activeFileName={report.json} />;
            case "LOAN_SEC&REG_SE002":
                return <SE002ExcelView activeFileName={report.json} />;
            case "NPL_ECPOMNE001":
                return <NE001ExcelView activeFileName={report.json} />;
            case "NBE_20_DEP_MR001":
                return <MR001ExcelView activeFileName={report.json} />;
            case "BUIL_CONSTXW002":
                return <XW002ExcelView activeFileName={report.json} />;
            case "BAL_SHEET_BS001":
                return <BS001ExcelView activeFileName={report.json} />;
            case "PRO&LOS_PL001":
                return <PL001ExcelView activeFileName={report.json} />;
            case "CAP_ADQ_CAP_QC001":
                return <QC001ExcelView activeFileName={report.json} />;
            case "CAP_ADQ_OFB_QO001":
                return <QO001ExcelView activeFileName={report.json} />;
            case "CAP_ADQ_ITEM_QI001":
                return <QI001ExcelView activeFileName={report.json} />;
            case "mp_ 021mp003":
                return <MP003ExcelView activeFileName={report.json} />;
            case "ARLAL001":
                return <AL001ExcelView activeFileName={report.json} />;
            case "001SD01001":
                return <SD01001ExcelView activeFileName={report.json} />;
            case "FASDBSFABS001":
                return <FABS001ExcelView activeFileName={report.json} />;
            case "QCR2C001":
            case "2C001":
            case "C2001":
            case "CAP_REQ_CREDIT_2C001":
                return <C2001ExcelView activeFileName={report.json} />;
            case "MFER6F001":
            case "6F001":
            case "DF001":
                return <DF001ExcelView activeFileName={report.json} />;
            case "MCR5C001":
            case "5C001":
                return <C5001ExcelView activeFileName={report.json} />;
            case "1IFD001":
            case "IFD001":
            case "1IFD001 IFD001":
            case "IFD001 IFD001":
                return <IFD001ExcelView activeFileName={report.json} />;
            case "IF1CQ001":
            case "CQ001":
            case "IF1CQ001 CQ001":
            case "CQ001 CQ001":
                return <CQ001ExcelView activeFileName={report.json} />;
            case "TXN001":
            case "N001":
            case "TXN001 N001":
            case "N001 N001":
                return <N001ExcelView activeFileName={report.json} />;
            default:
                return (
                    <>
                        <p className="text-center">
                            Report preview is not available for this item.
                        </p>
                    </>
                );
        }
    };

    return (
        <div className="mx-auto max-w-7xl p-4 md:p-6 2xl:p-10">
            <Breadcrumb pageName="Report View" />
            {isLoading ? (
                <div className="p-6 text-center text-gray-500">
                    Loading report details...
                </div>
            ) : data?.content ? (
                loadView(data.content)
            ) : (
                <div className="p-6 text-center text-gray-500">
                    No report content found.
                </div>
            )}
        </div>
    );
}
