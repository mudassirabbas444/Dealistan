import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import mongoose from 'mongoose';
import routes from './src/init/routes.js';
import { initializeSocketHandlers } from './src/websocket/socketHandlers.js';
import { setIO } from './src/websocket/io.js';

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        credentials: false
    }
});

const PORT = process.env.PORT || 5000;

// Add middleware
app.use(cors({ 
    origin: "*",
    credentials: false
}));

app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes
app.get('/', (req, res) => {
    res.send('Hello from server');
});

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        port: PORT,
        environment: process.env.NODE_ENV || 'development'
    });
});

// MongoDB connection health check endpoint
app.get('/api/health/db', (req, res) => {
    const connectionState = mongoose.connection.readyState;
    const stateNames = {
        0: 'disconnected',
        1: 'connected',
        2: 'connecting',
        3: 'disconnecting'
    };
    
    const health = {
        status: connectionState === 1 ? 'connected' : 'disconnected',
        connectionState: connectionState,
        connectionStateName: stateNames[connectionState] || 'unknown',
        database: mongoose.connection.db?.databaseName || null,
        host: mongoose.connection.host || null,
        port: mongoose.connection.port || null,
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    };
    
    console.log(`[${new Date().toISOString()}] 🏥 Health check requested:`, health);
    
    res.status(connectionState === 1 ? 200 : 503).json(health);
});

// Initialize routes
routes(app);

// Initialize Socket.IO handlers and expose io globally (only for non-serverless environments)
// Note: Socket.IO doesn't work with serverless functions like Vercel
if (!process.env.VERCEL && !process.env.VERCEL_ENV) {
    setIO(io);
    initializeSocketHandlers(io);
}

// Don't initialize database connection at module level for serverless
// The ensureDBConnection middleware will handle connection on each request
// For local development, connection will be initialized in index.js

// Export app and server for serverless environments
export { app, server };
export default app;
