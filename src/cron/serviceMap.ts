import { service as op001service } from "./OP001/service";
import { service as waadirservice } from "./WAADIR001/service";
import { service as se002service } from "./SE002/service";
import { service as regrl002service } from "./REGRL002/service";

export const getService = (id: string): Function | null => {
    const clean = (id || "").replace(/\s+/g, "").toUpperCase();

    if (clean.includes("REGRL002") || clean.includes("RL002")) {
        return regrl002service;
    }
    if (clean.includes("SE002")) {
        return se002service;
    }
    if (clean.includes("OP001") || clean.includes("SINGLECURRENCY")) {
        return op001service;
    }
    if (clean.includes("WAADIR001") || clean.includes("WAADIR")) {
        return waadirservice;
    }

    switch (id) {
        case "SINGLE CURRENCYOP001":
            return op001service;
        case "WAADIR001":
            return waadirservice;
        case "LOAN_SEC&REG_SE002":
            return se002service;
        case "LOAN_RAN & REGRL002":
        case "LOAN_RAN&REGRL002":
        case "REGRL002":
            return regrl002service;
        default:
            return null;
    }
};
