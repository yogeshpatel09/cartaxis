import express from "express";
import pool from "./config/DB.js";
import authRoutes from "./routes/auth.routes.js";
import uploadRoutes from "../src/routes/upload.routes.js";
import cookieParser from "cookie-parser";
import categories from "../src/routes/category.routes.js";
import productRoutes from "../src/routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import addressRoutes from "./routes/address.routes.js";
import orderRoutes from "./routes/order.routes.js";
import trackingRoutes from "./routes/tracking.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import cors from "cors";
const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "https://cartaxis.vercel.app",
  "https://cartaxis.pages.dev",
  "https://develop.cartaxis.pages.dev",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without origin (e.g. Postman/server-to-server)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api", categories);
app.use("/api", productRoutes);
app.use("/api", cartRoutes);
app.use("/api", addressRoutes);
app.use("/api", orderRoutes);
app.use("/api", trackingRoutes);
app.use("/api", paymentRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to YOGESH Team");
});

app.get("/health/db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS result");

    res.json({
      success: true,
      message: "Database connected successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Database error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

export default app;
