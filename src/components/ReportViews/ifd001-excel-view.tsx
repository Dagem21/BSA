"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
    IFD001JsonData,
    IFD001_REGIONS,
    IFD001_ROW_CODE_MAPPING
} from "@/utils/services/IFD001/jsonFormat";
import { cn } from "@/lib/utils";
import useApiFetch from "@/hooks/useAPIFetch";
import { toast } from "sonner";

interface IFD001ExcelViewProps {
    initialData?: IFD001JsonData;
    activeFileName?: string;
}

export function IFD001ExcelView({
    initialData,
    activeFileName
}: IFD001ExcelViewProps) {
    const [selectedSection, setSelectedSection] = useState<string>("all");
    const [viewTab, setViewTab] = useState<"grid" | "json">("grid");
    const [searchQuery, setSearchQuery] = useState("");
    const [currentFileName, setCurrentFileName] = useState<string>(
        activeFileName || ""
    );
    const [availableFiles, setAvailableFiles] = useState<string[]>([]);
    const [reportData, setReportData] = useState<IFD001JsonData | undefined>(
        initialData
    );

    const [selectedCell, setSelectedCell] = useState<{
        code: string;
        desc: string;
        region: string;
        value: string;
    } | null>(null);

    const { fetchData, data, isLoading, errors } = useApiFetch(
        {
            url: "/api/report/json-view",
            method: "GET"
        },
        false
    );

    useEffect(() => {
        if (!isLoading && data) {
            setReportData(data.data);
            if (data.fileName) setCurrentFileName(data.fileName);
            if (data.availableFiles) {
                const filtered = data.availableFiles.filter(
                    (f: string) =>
                        f.toUpperCase().includes("IFD001") ||
                        f.toUpperCase().includes("1IFD001")
                );
                setAvailableFiles(filtered.length > 0 ? filtered : data.availableFiles);
            }
        } else if (!isLoading && errors.details) {
            toast.error(
                errors.details?.response?.data?.error ||
                    "Failed to fetch IFD001 JSON report"
            );
        }
    }, [data, isLoading, errors]);

    const fetchJsonData = async (fileName?: string) => {
        const query = fileName
            ? { filename: fileName }
            : { type: "1IFD001" };
        fetchData({ params: query });
    };

    useEffect(() => {
        if (!initialData) {
            fetchJsonData(activeFileName);
        }
    }, [activeFileName]);

    const handleDownloadExcel = async () => {
        if (!currentFileName) return;
        const excelName = currentFileName.endsWith(".json")
            ? currentFileName.replace(/\.json$/, ".xlsx")
            : currentFileName;
        try {
            const res = await fetch(
                `/api/report/download?filename=${encodeURIComponent(excelName)}`
            );
            if (!res.ok) throw new Error("Download failed");
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = excelName;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (err: any) {
            toast.error(err.message || "Failed to download Excel file");
        }
    };

    // Item values lookup map: Code -> Value
    const itemsMap = useMemo(() => {
        const map: Record<string, string> = {};
        if (reportData?.ReturnItemsList) {
            reportData.ReturnItemsList.forEach((item) => {
                map[item.Code] = item.Value ?? "";
            });
        }
        return map;
    }, [reportData]);

    // Unique sections for filter
    const sectionOptions = [
        { id: "all", label: "All Sections" },
        { id: "Wadiah Savings Accounts", label: "Wadiah Savings" },
        { id: "Amanah/Qard Demand/Current Accounts", label: "Amanah/Qard Demand" },
        { id: "Mudarabah Time/Fixed Deposit Accounts", label: "Mudarabah Time/Fixed" },
        { id: "Total Deposit Accounts", label: "Total Deposit Accounts" },
        { id: "Unique Depositors", label: "Unique Depositors" },
        { id: "balances", label: "Outstanding Balances (ETB)" }
    ];

    // Filter rows
    const filteredRows = useMemo(() => {
        return IFD001_ROW_CODE_MAPPING.filter((rowDef) => {
            // Section filter
            if (selectedSection === "balances") {
                if (!rowDef.section.includes("Balance")) return false;
            } else if (selectedSection !== "all") {
                if (rowDef.section !== selectedSection) return false;
            }

            // Search query filter
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                const matchesPrefix = rowDef.prefix.toLowerCase().includes(q);
                const matchesSection = rowDef.section.toLowerCase().includes(q);
                const matchesCode = rowDef.codes.some((c) => c.toLowerCase().includes(q));
                return matchesPrefix || matchesSection || matchesCode;
            }

            return true;
        });
    }, [selectedSection, searchQuery]);

    const formatNum = (val: string | undefined): string => {
        if (!val || val === "0" || val === "") return "-";
        const num = parseFloat(val);
        return isNaN(num) ? val : num.toLocaleString("en-US", { maximumFractionDigits: 2 });
    };

    return (
        <div className="flex flex-col gap-6 w-full max-w-full overflow-hidden">
            {/* TOP HEADER CONTROLS */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-lg tracking-wider">
                            {reportData?.ReturnKey || "1IFD001"}
                        </span>
                        <h2 className="text-lg font-bold text-white tracking-wide">
                            Interest-Free Banking (IFB) Deposit Accounts & Balances
                        </h2>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                        Inst: <span className="text-slate-200 font-mono">{reportData?.InstCode || "0000001"}</span> |
                        FinYear: <span className="text-slate-200 font-mono">{reportData?.FinYear || "2026"}</span> |
                        Period: <span className="text-slate-200 font-mono">{reportData?.StartDate?.split("T")[0]} to {reportData?.EndDate?.split("T")[0]}</span>
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    {availableFiles.length > 0 && (
                        <select
                            value={currentFileName}
                            onChange={(e) => {
                                const fn = e.target.value;
                                setCurrentFileName(fn);
                                fetchJsonData(fn);
                            }}
                            className="text-xs bg-slate-800 text-slate-200 border border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500 max-w-[220px]"
                        >
                            {availableFiles.map((f) => (
                                <option key={f} value={f}>
                                    {f}
                                </option>
                            ))}
                        </select>
                    )}

                    <button
                        onClick={handleDownloadExcel}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-900/30 transition-all cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download Excel
                    </button>
                </div>
            </div>

            {/* NAVIGATION TABS & FILTER BAR */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="flex p-1 bg-slate-900/90 border border-slate-800 rounded-xl">
                        <button
                            onClick={() => setViewTab("grid")}
                            className={cn(
                                "px-4 py-2 text-xs font-medium rounded-lg transition-all",
                                viewTab === "grid"
                                    ? "bg-teal-600 text-white shadow-md shadow-teal-600/30 font-semibold"
                                    : "text-slate-400 hover:text-slate-200"
                            )}
                        >
                            Spreadsheet Grid
                        </button>
                        <button
                            onClick={() => setViewTab("json")}
                            className={cn(
                                "px-4 py-2 text-xs font-medium rounded-lg transition-all",
                                viewTab === "json"
                                    ? "bg-teal-600 text-white shadow-md shadow-teal-600/30 font-semibold"
                                    : "text-slate-400 hover:text-slate-200"
                            )}
                        >
                            Raw JSON
                        </button>
                    </div>

                    {viewTab === "grid" && (
                        <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-xl">
                            {sectionOptions.map((sec) => (
                                <button
                                    key={sec.id}
                                    onClick={() => setSelectedSection(sec.id)}
                                    className={cn(
                                        "px-3 py-1.5 text-xs rounded-lg whitespace-nowrap transition-all border",
                                        selectedSection === sec.id
                                            ? "bg-slate-800 text-teal-300 border-teal-500/50 font-medium"
                                            : "bg-slate-900/50 text-slate-400 border-slate-800 hover:text-slate-200"
                                    )}
                                >
                                    {sec.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {viewTab === "grid" && (
                    <div className="relative w-full sm:w-72">
                        <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search indicators or codes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-900/90 text-xs text-slate-200 placeholder-slate-400 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        />
                    </div>
                )}
            </div>

            {/* SELECTED CELL DETAILS BAR */}
            {selectedCell && viewTab === "grid" && (
                <div className="flex items-center justify-between p-3 bg-slate-900/80 border border-teal-500/30 rounded-xl text-xs text-slate-300">
                    <div className="flex items-center gap-4">
                        <span className="font-mono text-teal-400 font-semibold">{selectedCell.code}</span>
                        <span className="text-slate-400">|</span>
                        <span>{selectedCell.desc}</span>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-200">Region: <strong className="text-white">{selectedCell.region}</strong></span>
                    </div>
                    <div className="font-mono text-sm font-bold text-white bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">
                        {formatNum(selectedCell.value)}
                    </div>
                </div>
            )}

            {/* TAB CONTENTS */}
            {isLoading ? (
                <div className="flex flex-col items-center justify-center p-16 bg-slate-900/50 rounded-2xl border border-slate-800">
                    <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs text-slate-400 mt-3">Loading IFD001 report data...</span>
                </div>
            ) : viewTab === "json" ? (
                /* RAW JSON VIEW */
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">
                            Payload contains {reportData?.ReturnItemsList?.length || 0} ReturnItems
                        </span>
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(JSON.stringify(reportData, null, 2));
                                toast.success("JSON copied to clipboard");
                            }}
                            className="px-3 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition"
                        >
                            Copy JSON
                        </button>
                    </div>
                    <pre className="text-xs font-mono text-teal-400 overflow-x-auto max-h-[650px] p-3 leading-relaxed bg-black/40 rounded-xl border border-slate-900">
                        {JSON.stringify(reportData, null, 2)}
                    </pre>
                </div>
            ) : (
                /* SPREADSHEET GRID TABLE */
                <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
                    <div className="overflow-x-auto max-h-[700px]">
                        <table className="w-full text-left text-xs border-collapse">
                            <thead className="bg-slate-950/90 backdrop-blur sticky top-0 z-20 border-b border-slate-800">
                                <tr>
                                    <th className="p-3 text-slate-400 font-semibold sticky left-0 bg-slate-950 z-30 min-w-[280px] max-w-[340px] border-r border-slate-800">
                                        Deposit Reporting Indicators
                                    </th>
                                    {IFD001_REGIONS.map((region) => (
                                        <th
                                            key={region}
                                            className={cn(
                                                "p-3 font-semibold text-right min-w-[120px] whitespace-nowrap border-r border-slate-800/60",
                                                region === "Total"
                                                    ? "text-teal-400 bg-teal-950/20"
                                                    : "text-slate-300"
                                            )}
                                        >
                                            {region}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/40 text-slate-300">
                                {filteredRows.map((rowDef) => {
                                    const isTotalRow =
                                        rowDef.prefix.endsWith("_Total") ||
                                        rowDef.prefix.includes("Total") ||
                                        rowDef.prefix.includes("Inactive_Total");

                                    return (
                                        <tr
                                            key={rowDef.rowNumber}
                                            className={cn(
                                                "transition-colors",
                                                isTotalRow
                                                    ? "bg-slate-800/40 font-semibold text-white"
                                                    : "hover:bg-slate-800/30"
                                            )}
                                        >
                                            <td className={cn(
                                                "p-3 sticky left-0 z-10 border-r border-slate-800 text-xs",
                                                isTotalRow ? "bg-slate-900 font-semibold text-teal-300" : "bg-slate-900/95 text-slate-200"
                                            )}>
                                                <div className="truncate max-w-[320px]" title={rowDef.prefix}>
                                                    {rowDef.prefix}
                                                </div>
                                            </td>

                                            {rowDef.codes.map((code, idx) => {
                                                const region = IFD001_REGIONS[idx];
                                                const val = itemsMap[code] ?? "";
                                                const isTotalCol = region === "Total";
                                                const isSelected = selectedCell?.code === code;

                                                return (
                                                    <td
                                                        key={code}
                                                        onClick={() =>
                                                            setSelectedCell({
                                                                code,
                                                                desc: rowDef.prefix,
                                                                region,
                                                                value: val
                                                            })
                                                        }
                                                        className={cn(
                                                            "p-2.5 text-right font-mono border-r border-slate-800/30 cursor-pointer transition-colors",
                                                            isTotalCol
                                                                ? "bg-teal-950/10 text-teal-300 font-semibold"
                                                                : "text-slate-300",
                                                            isSelected
                                                                ? "ring-2 ring-teal-400 bg-teal-900/30"
                                                                : "hover:bg-slate-800/60"
                                                        )}
                                                    >
                                                        {formatNum(val)}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
