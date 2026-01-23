import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// The Pool automatically reads PGHOST, PGUSER, PGDATABASE, etc. from env
const pool = new Pool({
    max: 20,
    idleTimeoutMillis: 30000,
});

export const query = (text: string, params?: any[]) => pool.query(text, params);

export const closePool = async () => {
    await pool.end();
};