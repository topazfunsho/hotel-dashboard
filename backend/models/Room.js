
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
    {
        roomNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Standard",
                "Deluxe",
                "Executive",
                "Presidential",
            ],
        },

        description: {
            type: String,
            default: "",
        },

        pricePerNight: {
            type: Number,
            required: true,
            min: 0,
        },

        capacity: {
            type: Number,
            required: true,
            min: 1,
        },

        bedType: {
            type: String,
            default: "Queen Bed",
        },

        size: {
            type: Number,
            default: 25,
        },

        amenities: {
            type: [String],
            default: [],
        },
        floor: {
            type: String,
            default: "Not specified",
        },

        images: {
            type: [String],
            default: [],
        },

        operationalStatus: {
            type: String,
            enum: [
                "ready",
                "dirty",
                "cleaning",
                "maintenance",
            ],
            default: "ready",
        },
        bookingLockToken: {
            type: String,
            default: null,
        },

        bookingLockExpiresAt: {
            type: Date,
            default: null,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

roomSchema.index({ category: 1, isActive: 1 });

const Room = mongoose.model("Room", roomSchema);

export default Room;
