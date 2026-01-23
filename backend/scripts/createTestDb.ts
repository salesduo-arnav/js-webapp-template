import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const dbName = 'mydb_test';

const createDb = async () => {
    // Connect to the default 'postgres' database to perform admin commands
    const client = new Client({
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
        host: process.env.PGHOST,
        port: parseInt(process.env.PGPORT || '5432'),
        database: 'postgres',
    });

    try {
        await client.connect();
        console.log(`Creating test database: ${dbName}...`);

        // 1. Terminate existing connections to the test DB (if any)
        // This prevents "database is being accessed by other users" errors
        await client.query(`
            SELECT pg_terminate_backend(pg_stat_activity.pid)
            FROM pg_stat_activity
            WHERE pg_stat_activity.datname = '${dbName}'
            AND pid <> pg_backend_pid();
        `);

        // 2. Drop if exists (Ensure clean slate)
        await client.query(`DROP DATABASE IF EXISTS "${dbName}";`);

        // 3. Create fresh DB
        await client.query(`CREATE DATABASE "${dbName}";`);

        console.log('Test database created successfully.');
    } catch (err) {
        console.error('Error creating test database:', err);
        process.exit(1);
    } finally {
        await client.end();
    }
};

createDb();