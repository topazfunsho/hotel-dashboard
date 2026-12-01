
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    try {
        const token = req.cookies?.funsho_session;

        if (!token) {
            return res.status(401).json({
                message: "Please log in to continue.",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // IMPORTANT: Login stores the ID as "id", not "userId".
        const user = await User.findById(decoded.id).select(
            "fullName email role isActive"
        );

        if (!user || !user.isActive) {
            return res.status(401).json({
                message: "Your account is unavailable.",
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            message: "Session expired or invalid. Please log in again.",
        });
    }
};
