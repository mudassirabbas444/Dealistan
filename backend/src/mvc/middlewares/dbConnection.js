import { ensureConnection } from "../../utils/waitForConnection.js";

/**
 * Middleware to ensure MongoDB connection before handling requests
 * This is especially important for serverless environments like Vercel
 */
export const ensureDBConnection = async (req, res, next) => {
    try {
        await ensureConnection();
        next();
    } catch (error) {
        console.error("Database connection error in middleware:", error.message);
        return res.status(503).json({
            success: false,
            message: "Database connection failed. Please try again.",
            error: process.env.NODE_ENV === "development" ? error.message : undefined
        });
    }
};
