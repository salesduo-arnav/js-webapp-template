import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// The Pool automatically reads PGHOST, PGUSER, PGDATABASE, etc. from env
const pool = new Pool({
    max: 20,
    idleTimeoutMillis: 30000,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const query = (text: string, params?: any[]) => pool.query(text, params);

export const closePool = async () => {
    await pool.end();
};

export const testConnection = async (retries = 10, delay = 5000) => {
    while (retries > 0) {
        try {
            const client = await pool.connect();
            client.release();
            console.log('Database connected successfully');
            return true;
        } catch (err) {
            console.error(`Database connection failed: ${err}. Retrying in ${delay / 1000}s... (${retries} retries left)`);
            retries--;
            await new Promise(res => setTimeout(res, delay));
        }
    }
    throw new Error('Could not connect to database after multiple retries');
};