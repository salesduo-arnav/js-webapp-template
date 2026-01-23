import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const dbName = 'mydb_test';

const deleteDb = async () => {
    const client = new Client({
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
        host: process.env.PGHOST,
        port: parseInt(process.env.PGPORT || '5432'),
        database: 'postgres',
    });

    try {
        await client.connect();
        console.log(`Deleting test database: ${dbName}...`);

        // 1. Terminate connections first
        await client.query(`
            SELECT pg_terminate_backend(pg_stat_activity.pid)
            FROM pg_stat_activity
            WHERE pg_stat_activity.datname = '${dbName}'
            AND pid <> pg_backend_pid();
        `);

        // 2. Drop the DB
        await client.query(`DROP DATABASE IF EXISTS "${dbName}";`);

        console.log('Test database deleted.');
    } catch (err) {
        console.error('Error deleting test database:', err);
        // We don't exit(1) here because if cleanup fails, it shouldn't fail the build
    } finally {
        await client.end();
    }
};

deleteDb();