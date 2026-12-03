
import mongoose from "mongoose";
import crypto from "crypto";

const reservationSchema = new mongoose.Schema(
    {
        reservationNumber: {
            type: String,
            unique: true,
            default: () => `FUN-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
        },

        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Room",
            required: true,
        },

        guest: {
            fullName: {
                type: String,
                required: true,
                trim: true,
            },

            email: {
                type: String,
                required: true,
                lowercase: true,
                trim: true,
            },

            phone: {
                type: String,
                required: true,
                trim: true,
            },
        },

        checkIn: {
            type: Date,
            required: true,
        },

        checkOut: {
            type: Date,
            required: true,
        },

        numberOfGuests: {
            type: Number,
            required: true,
            min: 1,
        },

        numberOfNights: {
            type: Number,
            required: true,
            min: 1,
        },

        pricePerNight: {
            type: Number,
            required: true,
            min: 0,
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },

        currency: {
            type: String,
            default: "NGN",
        },

        status: {
            type: String,
            enum: [
                "pending_payment",
                "confirmed",
                "checked_in",
                "checked_out",
                "cancelled",
                "no_show",
                "expired",
            ],
            default: "pending_payment",
        },

        paymentStatus: {
            type: String,
            enum: [
                "unpaid",
                "paid",
                "failed",
                "refunded",
            ],
            default: "unpaid",
        },

        holdExpiresAt: {
            type: Date,
            default: null,
        },

        specialRequests: {
            type: String,
            default: "",
            trim: true,
            maxlength: 1000,
        },
    },
    {
        timestamps: true,
    }
);

// Validate that checkout is after check-in.
reservationSchema.pre("validate", function () {
    if (
        this.checkIn &&
        this.checkOut &&
        this.checkOut <= this.checkIn
    ) {
        this.invalidate(
            "checkOut",
            "Check-out must be after check-in."
        );
    }
});

// Improve searches for room availability.
reservationSchema.index({
    room: 1,
    status: 1,
    checkIn: 1,
    checkOut: 1,
});

const Reservation = mongoose.model(
    "Reservation",
    reservationSchema
);

export default Reservation;
