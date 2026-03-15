import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendOTP } from "../utils/mailer.js";

const router = express.Router();

// REGISTER — step 1: validate student ID + email, send OTP
router.post("/register", async (req, res) => {
    const { studentId, email, password } = req.body;
    try {
        const student = await User.findOne({
            studentId: studentId.trim().toUpperCase(),
            email: email.trim().toLowerCase()
        });
        if (!student)
            return res.status(404).json({ message: "Student ID and email do not match our records." });
        if (student.isVerified)
            return res.status(400).json({ message: "Account already activated. Please login." });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        student.otp = await bcrypt.hash(otp, 10);
        student.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
        student.password = await bcrypt.hash(password, 10);
        await student.save();
        await sendOTP(email, otp);

        res.json({ message: "OTP sent to your email." });
    } catch (err) {
        console.error("Register error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// VERIFY OTP — step 2: verify OTP, activate account
router.post("/verify-otp", async (req, res) => {
    const { studentId, email, otp } = req.body;
    try {
        const student = await User.findOne({ studentId, email });
        if (!student) return res.status(404).json({ message: "Student not found." });
        if (student.otpExpiry < new Date())
            return res.status(400).json({ message: "OTP expired. Please register again." });

        const valid = await bcrypt.compare(otp, student.otp);
        if (!valid) return res.status(400).json({ message: "Invalid OTP." });

        student.isVerified = true;
        student.otp = "";
        student.otpExpiry = null;
        await student.save();

        const token = jwt.sign(
            { id: student._id, studentId: student.studentId, branch: student.branch },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ token, student: { name: student.name, branch: student.branch, year: student.year, email: student.email, studentId: student.studentId } });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// LOGIN
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const student = await User.findOne({ email });
        if (!student) return res.status(404).json({ message: "Student not found." });
        if (!student.isVerified)
            return res.status(403).json({ message: "Account not activated. Please complete registration." });

        const valid = await bcrypt.compare(password, student.password);
        if (!valid) return res.status(400).json({ message: "Incorrect password." });

        const token = jwt.sign(
            { id: student._id, studentId: student.studentId, branch: student.branch },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ token, student: { name: student.name, branch: student.branch, year: student.year, email: student.email, studentId: student.studentId } });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

export default router;