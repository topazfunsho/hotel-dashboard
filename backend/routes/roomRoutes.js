
import express from "express";

import {
    getRooms,
    getRoomById,
    createRoom,
} from "../controllers/roomController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getRooms);
router.get("/:id", getRoomById);
router.post("/", protect, createRoom);

export default router;
