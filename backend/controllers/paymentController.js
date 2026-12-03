
import crypto from "crypto";
import Reservation from "../models/Reservation.js";
import Payment from "../models/Payment.js";

const PAYSTACK_URL = "https://api.paystack.co";

// Initialise Paystack payment
export const initializePayment = async (req, res) => {
    try {
        const { reservationId } = req.body;

        if (!reservationId) {
            return res.status(400).json({
                success: false,
                message: "Reservation ID is required.",
            });
        }

        const reservation = await Reservation.findById(reservationId);

        if (!reservation) {
            return res.status(404).json({
                success: false,
                message: "Reservation not found.",
            });
        }

        if (
            reservation.status !== "pending_payment" ||
            reservation.paymentStatus !== "unpaid" ||
            !reservation.holdExpiresAt ||
            reservation.holdExpiresAt <= new Date()
        ) {
            return res.status(400).json({
                success: false,
                message: "Reservation has expired or is not awaiting payment.",
            });
        }

        if (!process.env.PAYSTACK_SECRET_KEY) {
            return res.status(500).json({
                success: false,
                message: "Payment configuration is incomplete.",
            });
        }

        const reference = `FUN-${crypto.randomUUID()}`;

        const amountInKobo = Math.round(
            reservation.totalAmount * 100
        );

        const response = await fetch(
            `${PAYSTACK_URL}/transaction/initialize`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: reservation.guest.email,
                    amount: amountInKobo,
                    currency: "NGN",
                    reference,
                    callback_url: process.env.PAYSTACK_CALLBACK_URL,
                    metadata: {
                        reservationId: reservation._id.toString(),
                        reservationNumber: reservation.reservationNumber,
                    },
                }),
            }
        );

        const result = await response.json();

        if (!response.ok || !result.status) {
            console.error("Paystack initialization failed:", result);

            return res.status(502).json({
                success: false,
                message: "Unable to initialise payment.",
            });
        }

        await Payment.create({
            reservation: reservation._id,
            reference,
            amount: reservation.totalAmount,
            currency: "NGN",
            status: "initialized",
        });

        return res.status(200).json({
            success: true,
            message: "Payment initialized successfully.",
            authorizationUrl: result.data.authorization_url,
            reference: result.data.reference,
        });

    } catch (error) {
        console.error("Payment initialization error:", error);

        return res.status(500).json({
            success: false,
            message: "Payment initialization failed.",
        });
    }
};

// Verify Paystack payment
export const verifyPayment = async (req, res) => {
    try {
        const { reference } = req.params;

        if (!reference) {
            return res.status(400).json({
                success: false,
                message: "Payment reference is required.",
            });
        }

        const payment = await Payment.findOne({ reference });

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment record not found.",
            });
        }

        // Already verified successfully: return the existing result.
        if (payment.status === "success") {
            return res.status(200).json({
                success: true,
                message: "Payment already verified.",
                reservationId: payment.reservation,
            });
        }

        const response = await fetch(
            `${PAYSTACK_URL}/transaction/verify/${encodeURIComponent(reference)}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                },
            }
        );

        const result = await response.json();

        if (!response.ok || !result.status) {
            return res.status(502).json({
                success: false,
                message: "Unable to verify payment with Paystack.",
            });
        }

        const transaction = result.data;

        const expectedAmount = Math.round(payment.amount * 100);

        const validPayment =
            transaction.status === "success" &&
            transaction.reference === payment.reference &&
            transaction.amount === expectedAmount &&
            transaction.currency === payment.currency;

        if (!validPayment) {
            payment.status =
                transaction.status === "failed" ? "failed" : "abandoned";

            payment.gatewayResponse = transaction;
            await payment.save();

            return res.status(400).json({
                success: false,
                message: "Payment could not be verified successfully.",
            });
        }

        // Confirm only if the reservation is still awaiting payment.
        const reservation = await Reservation.findOneAndUpdate(
            {
                _id: payment.reservation,
                status: "pending_payment",
                paymentStatus: "unpaid",
                holdExpiresAt: { $gt: new Date() },
            },
            {
                $set: {
                    status: "confirmed",
                    paymentStatus: "paid",
                },
            },
            { new: true }
        );

        if (!reservation) {
            return res.status(409).json({
                success: false,
                message: "Reservation hold has expired or is no longer payable. Contact the hotel for assistance.",
            });
        }

        payment.status = "success";
        payment.channel = transaction.channel;
        payment.paidAt = transaction.paid_at
            ? new Date(transaction.paid_at)
            : new Date();
        payment.gatewayResponse = transaction;

        await payment.save();

        return res.status(200).json({
            success: true,
            message: "Payment verified and reservation confirmed.",
            reservationId: reservation._id,
            reservationNumber: reservation.reservationNumber,
        });

    } catch (error) {
        console.error("Payment verification error:", error);

        return res.status(500).json({
            success: false,
            message: "Payment verification failed.",
        });
    }
};
