
import express from "express";

import {
    checkAvailability,
    createReservation,
} from "../controllers/reservationController.js";

const router = express.Router();

router.get("/availability", checkAvailability);
router.post("/", createReservation);

export default router;
