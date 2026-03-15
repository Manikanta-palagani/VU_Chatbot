import express from "express";
import { verifyToken } from "../middleware/auth.js";
import User from "../models/User.js";

const router = express.Router();

// GET /api/profile — return full student profile
router.get("/", verifyToken, async (req, res) => {
    try {
        const student = await User.findById(req.user.id).select("-password -otp -otpExpiry");
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// PUT /api/profile — update any allowed profile fields
router.put("/", verifyToken, async (req, res) => {
    const allowed = [
        "phone", "gender", "dateOfBirth", "nationality", "profilePhoto",
        "address",
        "section", "course", "hostelResident", "hostelBlock", "busRoute",
        "parentName", "parentPhone", "parentRelation",
        // Academic data (admin/system normally sets these, but allow for demo)
        "cgpa", "attendance", "semester", "semesters", "backlogs",
        "admissionYear", "graduationYear", "scholarshipName",
    ];

    const updates = {};
    for (const key of allowed) {
        if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    try {
        const student = await User.findByIdAndUpdate(
            req.user.id,
            { $set: updates },
            { new: true, runValidators: true }
        ).select("-password -otp -otpExpiry");
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

export default router;