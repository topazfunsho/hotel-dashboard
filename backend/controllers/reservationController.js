
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import Room from "../models/Room.js";
import Reservation from "../models/Reservation.js";

// Parse YYYY-MM-DD as a UTC date.
const parseDateOnly = (value) => {
    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return null;
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== value
    ) {
        return null;
    }

    return date;
};

// GET available rooms
export const checkAvailability = async (req, res) => {
    try {
        const { checkIn, checkOut, guests } = req.query;

        const startDate = parseDateOnly(checkIn);
        const endDate = parseDateOnly(checkOut);
        const guestCount = Number(guests);

        if (
            !startDate ||
            !endDate ||
            endDate <= startDate ||
            !Number.isInteger(guestCount) ||
            guestCount < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid dates and guest information.",
            });
        }

        const now = new Date();

        const rooms = await Room.find({
            isActive: true,
            operationalStatus: "ready",
            capacity: { $gte: guestCount },
            $or: [
                { bookingLockExpiresAt: null },
                { bookingLockExpiresAt: { $exists: false } },
                { bookingLockExpiresAt: { $lt: now } },
            ],
        });

        const unavailableReservations = await Reservation.find({
            room: { $in: rooms.map(room => room._id) },
            checkIn: { $lt: endDate },
            checkOut: { $gt: startDate },
            $or: [
                {
                    status: {
                        $in: ["confirmed", "checked_in"],
                    },
                },
                {
                    status: "pending_payment",
                    holdExpiresAt: { $gt: now },
                },
            ],
        }).select("room");

        const unavailableIds = new Set(
            unavailableReservations.map(
                reservation => reservation.room.toString()
            )
        );

        const availableRooms = rooms.filter(
            room => !unavailableIds.has(room._id.toString())
        );

        return res.status(200).json({
            success: true,
            count: availableRooms.length,
            rooms: availableRooms,
        });

    } catch (error) {
        console.error("Availability error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to check room availability.",
        });
    }
};

// CREATE a reservation
export const createReservation = async (req, res) => {
    let lockedRoomId = null;
    let lockToken = null;

    try {
        const {
            roomId,
            checkIn,
            checkOut,
            numberOfGuests,
            guest,
            specialRequests,
        } = req.body;

        const startDate = parseDateOnly(checkIn);
        const endDate = parseDateOnly(checkOut);
        const guests = Number(numberOfGuests);

        if (
            !roomId ||
            !mongoose.Types.ObjectId.isValid(roomId) ||
            !startDate ||
            !endDate ||
            endDate <= startDate ||
            !Number.isInteger(guests) ||
            guests < 1 ||
            !guest?.fullName?.trim() ||
            !guest?.email?.trim() ||
            !guest?.phone?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid room, dates and guest details.",
            });
        }

        if (startDate < parseDateOnly(
            new Date().toISOString().slice(0, 10)
        )) {
            return res.status(400).json({
                success: false,
                message: "Check-in cannot be in the past.",
            });
        }

        // Acquire a short-lived atomic lock on the physical room.
        lockToken = randomUUID();

        const now = new Date();

        const lockedRoom = await Room.findOneAndUpdate(
            {
                _id: roomId,
                isActive: true,
                operationalStatus: "ready",
                capacity: { $gte: guests },
                $or: [
                    { bookingLockExpiresAt: null },
                    { bookingLockExpiresAt: { $exists: false } },
                    { bookingLockExpiresAt: { $lt: now } },
                ],
            },
            {
                $set: {
                    bookingLockToken: lockToken,
                    bookingLockExpiresAt: new Date(
                        now.getTime() + 30 * 1000
                    ),
                },
            },
            { new: true }
        );

        if (!lockedRoom) {
            return res.status(409).json({
                success: false,
                message: "This room is unavailable. Please search again.",
            });
        }

        lockedRoomId = lockedRoom._id;

        // Check for overlapping reservations while holding the lock.
        const existingReservation = await Reservation.findOne({
            room: lockedRoom._id,
            checkIn: { $lt: endDate },
            checkOut: { $gt: startDate },
            $or: [
                {
                    status: {
                        $in: ["confirmed", "checked_in"],
                    },
                },
                {
                    status: "pending_payment",
                    holdExpiresAt: { $gt: new Date() },
                },
            ],
        });

        if (existingReservation) {
            return res.status(409).json({
                success: false,
                message: "This room has just been booked for those dates.",
            });
        }

        const millisecondsPerNight = 24 * 60 * 60 * 1000;

        const numberOfNights = Math.round(
            (endDate - startDate) / millisecondsPerNight
        );

        // Always calculate the price using the database room record.
        const pricePerNight = lockedRoom.pricePerNight;
        const totalAmount = pricePerNight * numberOfNights;

        const holdExpiresAt = new Date(
            Date.now() + 15 * 60 * 1000
        );

        const reservation = await Reservation.create({
            room: lockedRoom._id,

            guest: {
                fullName: guest.fullName.trim(),
                email: guest.email.trim().toLowerCase(),
                phone: guest.phone.trim(),
            },

            checkIn: startDate,
            checkOut: endDate,
            numberOfGuests: guests,
            numberOfNights,
            pricePerNight,
            totalAmount,
            currency: "NGN",

            status: "pending_payment",
            paymentStatus: "unpaid",
            holdExpiresAt,

            specialRequests: specialRequests || "",
        });

        return res.status(201).json({
            success: true,
            message: "Reservation created. Complete payment within 15 minutes.",
            reservation: {
                id: reservation._id,
                reservationNumber: reservation.reservationNumber,
                room: {
                    id: lockedRoom._id,
                    roomNumber: lockedRoom.roomNumber,
                    name: lockedRoom.name,
                    category: lockedRoom.category,
                },
                guest: reservation.guest,
                checkIn: reservation.checkIn,
                checkOut: reservation.checkOut,
                numberOfGuests: reservation.numberOfGuests,
                numberOfNights: reservation.numberOfNights,
                pricePerNight: reservation.pricePerNight,
                totalAmount: reservation.totalAmount,
                currency: reservation.currency,
                status: reservation.status,
                paymentStatus: reservation.paymentStatus,
                holdExpiresAt: reservation.holdExpiresAt,
            },
        });

    } catch (error) {
        console.error("Reservation creation error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create reservation.",
        });

    } finally {
        // Release the short-lived room lock.
        if (lockedRoomId && lockToken) {
            try {
                await Room.updateOne(
                    {
                        _id: lockedRoomId,
                        bookingLockToken: lockToken,
                    },
                    {
                        $set: {
                            bookingLockToken: null,
                            bookingLockExpiresAt: null,
                        },
                    }
                );
            } catch (error) {
                console.error("Room lock release error:", error);
            }
        }
    }
};


// import Reservation from "../models/Reservation.js";

// Get all reservations for the hotel dashboard
export const getReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find()
            .populate("room", "roomNumber name category pricePerNight")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: reservations.length,
            reservations,
        });
    } catch (error) {
        console.error("Get reservations error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve reservations.",
        });
    }
};