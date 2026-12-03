
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        reservation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Reservation",
            required: true,
        },

        reference: {
            type: String,
            required: true,
            unique: true,
        },

        amount: {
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
                "initialized",
                "success",
                "failed",
                "abandoned",
            ],
            default: "initialized",
        },

        channel: {
            type: String,
            default: null,
        },

        paidAt: {
            type: Date,
            default: null,
        },

        gatewayResponse: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
