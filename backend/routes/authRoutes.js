
import express from "express";
import rateLimit from "express-rate-limit";

import {
    login,
    logout,
    getCurrentUser,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Too many login attempts. Please try again later.",
    },
});

router.post("/login", loginLimiter, login);
router.post("/logout", logout);
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        user: {
            id: req.user._id,
            fullName: req.user.fullName,
            email: req.user.email,
            role: req.user.role,
        },
    });
});

export default router;
