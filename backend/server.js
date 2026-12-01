
import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}));

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use((req, res, next) => {
    if (req.path.startsWith("/api/")) {
        res.set("Cache-Control", "no-store");
    }
    next();
});
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.json({ message: "FUNSHO HOTEL API is running." });
});

const startServer = async () => {
    try {
        if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
            throw new Error("Missing MONGO_URI or JWT_SECRET in .env");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error.message);
        process.exit(1);
    }
};

startServer();
