// Load environment variables FIRST, before any other imports
// Only load .env file in development (Vercel provides env vars automatically)
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const isDev = (process.env.NODE_ENV || 'development') === 'development';

if (isDev) {
  // Get current file directory for ES modules
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  
  // Load .env file from the root directory (only in development)
  dotenv.config({ path: join(__dirname, '.env') });
}

// Now import other modules
import app, { server } from './app.js';
import { connectDB } from './src/init/db.js';

// Vercel automatically sets PORT, use it or fallback to 5000
const PORT = process.env.PORT || 5000;

// Traditional server (local development): Start server and connect DB
// On Vercel, this code won't run - Vercel uses the exported app from api/index.js
if (!process.env.VERCEL && !process.env.VERCEL_ENV) {
    server.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running on port ${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
        console.log(`Socket.IO server is ready for connections`);
        
        // Connect to database after server starts (non-blocking)
        connectDB().then(() => {
            console.log('Database connected successfully');
        }).catch((error) => {
            console.error('Database connection failed:', error);
            // Don't exit - let server run without DB for debugging
        });
    }).on('error', (error) => {
        if (error.code === 'EADDRINUSE') {
            console.error(`❌ Port ${PORT} is already in use.`);
            console.error(`   Please stop the process using port ${PORT} or change the PORT in .env`);
            console.error(`   To find the process: netstat -ano | findstr :${PORT}`);
            console.error(`   To kill it: taskkill /F /PID <PID>`);
            process.exit(1);
        } else {
            console.error('❌ Server error:', error);
            process.exit(1);
        }
    });
}

// Export for compatibility
export { app, server };
export default app;