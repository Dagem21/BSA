import { getOraclePool } from "@/lib/oracle";
import oracledb from "oracledb";

export const findREGRL002DW = async (query?: any) => {
    let connection;
    try {
        const pool = await getOraclePool();
        connection = await pool.getConnection();

        let baseQuery = `SELECT * FROM whuser.w_conv_by_range_region_f WHERE 1=1`;
        const queryParams: any = {};

        if (query?.BUSINESS_DATE) {
            baseQuery += ` AND business_date = TO_DATE(:BUSINESS_DATE, 'YYYY-MM-DD')`;
            queryParams.BUSINESS_DATE = query.BUSINESS_DATE?.substring(0, 10);
        }

        const REGRL002 = await connection.execute(baseQuery, queryParams, {
            outFormat: oracledb.OUT_FORMAT_OBJECT
        });

        return REGRL002;
    } catch (e) {
        console.error("Error in findREGRL002DW:", e);
        return null;
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error("Error closing connection in findREGRL002DW:", err);
            }
        }
    }
};

