import { getOraclePool } from "@/lib/oracle";
import oracledb from "oracledb";

export const findDR002DW = async (query?: any) => {
    let connection;
    try {
        const pool = await getOraclePool();
        connection = await pool.getConnection();

        let baseQuery = `SELECT * FROM whuser.W_conv_by_range_region_f WHERE 1=1`;
        const queryParams: any = {};

        if (query?.BUSINESS_DATE) {
            baseQuery += ` AND business_date = TO_DATE(:BUSINESS_DATE, 'YYYY-MM-DD')`;
            queryParams.BUSINESS_DATE = query.BUSINESS_DATE?.substring(0, 10);
        }

        const DR002 = await connection.execute(baseQuery, queryParams, {
            outFormat: oracledb.OUT_FORMAT_OBJECT
        });

        return DR002;
    } catch (e) {
        console.error("Error in findDR002DW:", e);
        return null;
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error("Error closing connection in findDR002DW:", err);
            }
        }
    }
};
