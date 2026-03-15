import express from "express";
import { verifyToken } from "../middleware/auth.js";

import Application from "../models/Application.js";
import Course from "../models/Course.js";

const router = express.Router();

// Get available extra courses for this student's branch
router.get("/available", verifyToken, async (req, res) => {
    try {
        const branch = req.user.branch.toLowerCase();
        const courses = await Course.find({
            category: { $in: ["all", branch] }
        });
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Get student's applications
router.get("/", verifyToken, async (req, res) => {
    try {
        const apps = await Application.find({ student: req.user.id }).populate("course");
        res.json(apps);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Apply for a course
router.post("/", verifyToken, async (req, res) => {
    const { courseId } = req.body;
    try {
        const existing = await Application.findOne({ student: req.user.id, course: courseId });
        if (existing) return res.status(400).json({ message: "Already applied for this course." });
        const app = await Application.create({ student: req.user.id, course: courseId });
        await app.populate("course");
        res.json(app);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

export default router;