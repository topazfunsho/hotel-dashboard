
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import readline from "readline";
import User from "../models/User.js"
// import User from "../models/User.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const ask = (question) =>
    new Promise((resolve) => rl.question(question, resolve));

async function createUser() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully!");

        const fullName = await ask("Full name: ");
        const email = await ask("Email address: ");
        const password = await ask("Password: ");

        const role = await ask(
            "Role (admin/manager/receptionist/housekeeping): "
        );

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedRole = role.trim().toLowerCase();

        if (!["admin", "manager", "receptionist", "housekeeping"].includes(normalizedRole)) {
            throw new Error("Invalid user role.");
        }

        if (password.length < 12) {
            throw new Error("Password must contain at least 12 characters.");
        }

        const existingUser = await User.findOne({
            email: normalizedEmail,
        });

        if (existingUser) {
            console.log("A user with this email already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({
            fullName: fullName.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: normalizedRole,
            isActive: true,
        });

        console.log("User created successfully!");
    } catch (error) {
        console.error("Error creating user:", error.message);
    } finally {
        rl.close();
        await mongoose.disconnect();
    }
}

createUser();
