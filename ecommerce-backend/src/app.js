import express from 'express';
import pool from './config/DB.js';
import authRoutes from './routes/auth.routes.js';
import cookieParser from 'cookie-parser';
import verifyToken from './middleware/auth.middleware.js';
const app = express();

app.use(express.json()); // for convert data to json

app.use(cookieParser());
app.use('/api/auth', authRoutes);

app.get("/", (req, res) => {
    res.send(`welcome to YOGESH Team ${verifyToken} `)
})

app.get("/health/db", async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1 AS result');

        res.json({
            success: true,
            message: 'Database connected successfully',
            data: rows
        });
    } catch (error) {
        console.error('Database error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        });
    }
})

export default app;