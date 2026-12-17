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
  dotenv.config({ path: join(__dirname, '..', '.env') });
}

// Now import the app
import app from '../app.js';

// Export app for Vercel (required by @vercel/node)
// On Vercel, connection will be established on first request via connectDB() in each route
export default app;
