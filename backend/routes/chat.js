import express from "express";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/", verifyToken, async (req, res) => {
    const { message, history } = req.body;
    try {
        const response = await fetch(process.env.PYTHON_API + "/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message,
                history: history || [],
                student_id: req.user.studentId,
            }),
        });
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: "Chat service error", error: err.message });
    }
});

export default router;