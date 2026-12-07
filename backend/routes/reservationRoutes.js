import express from "express";

import {
    checkAvailability,
    createReservation,
    getReservations,
} from "../controllers/reservationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer routes
router.get("/availability", checkAvailability);
router.post("/", createReservation);

// Dashboard route (requires staff login)
router.get("/", protect, getReservations);

export default router;