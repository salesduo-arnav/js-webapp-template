import app from './app';
import dotenv from 'dotenv';
import { closePool } from './config/db'; // Import the new function

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Graceful Shutdown Logic
const shutdown = async (signal: string) => {
    console.log(`${signal} received: closing HTTP server`);

    server.close(async () => {
        console.log('HTTP server closed');

        try {
            // Close Database Pool
            await closePool();
            console.log('Database pool closed');
            process.exit(0);
        } catch (err) {
            console.error('Error closing database pool:', err);
            process.exit(1);
        }
    });
};

// Listen for termination signals
process.on('SIGTERM', () => shutdown('SIGTERM')); // Docker stop
process.on('SIGINT', () => shutdown('SIGINT'));   // Ctrl+C locally