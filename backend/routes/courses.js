import express from "express";
import Course from "../models/Course.js";

const router = express.Router();

// Public — no auth needed
router.get("/", async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

export default router;