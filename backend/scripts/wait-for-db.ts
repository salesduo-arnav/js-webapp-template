import { testConnection, closePool } from '../src/config/db';

const wait = async () => {
    try {
        console.log('Waiting for database connection...');
        await testConnection(20, 2000); // Wait up to 40 seconds
        await closePool();
        process.exit(0);
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
};

wait();
