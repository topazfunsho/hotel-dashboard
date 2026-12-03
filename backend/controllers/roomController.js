
import Room from "../models/Room.js";

// GET all active rooms
export const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find({ isActive: true })
            .sort({ category: 1, roomNumber: 1 });

        res.status(200).json({
            success: true,
            count: rooms.length,
            rooms,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve rooms.",
        });
    }
};

// GET a single room
export const getRoomById = async (req, res) => {
    try {
        const room = await Room.findOne({
            _id: req.params.id,
            isActive: true,
        });

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found.",
            });
        }

        res.status(200).json({
            success: true,
            room,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid room ID.",
        });
    }
};

// CREATE a room
export const createRoom = async (req, res) => {
    try {
        const {
            roomNumber,
            name,
            category,
            description,
            pricePerNight,
            capacity,
            bedType,
            size,
            amenities,
            images,
        } = req.body;

        const room = await Room.create({
            roomNumber,
            name,
            category,
            description,
            pricePerNight,
            capacity,
            bedType,
            size,
            amenities,
            images,
        });

        res.status(201).json({
            success: true,
            message: "Room created successfully.",
            room,
        });
    } catch (error) {
        res.status(error.code === 11000 ? 409 : 400).json({
            success: false,
            message: error.code === 11000
                ? "This room number already exists."
                : error.message,
        });
    }
};
