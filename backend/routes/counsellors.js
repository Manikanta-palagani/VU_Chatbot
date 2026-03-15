import express from "express";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

const counsellors = [
    {
        name: "Dr. Priya Ramachandran",
        specialization: "Academic Stress, Anxiety, Depression",
        email: "priya.ramachandran@vignan.ac.in",
        phone: "+91-863-2344700 Ext. 201",
        availability: "Mon, Wed, Fri — 9:00 AM to 4:00 PM",
    },
    {
        name: "Mr. Arjun Venkatesh",
        specialization: "Career Guidance, Personal Development",
        email: "arjun.venkatesh@vignan.ac.in",
        phone: "+91-863-2344700 Ext. 202",
        availability: "Tue, Thu — 10:00 AM to 3:00 PM",
    },
];

// Public — brief info only
router.get("/", (req, res) => {
    res.json(counsellors.map(c => ({ name: c.name, specialization: c.specialization })));
});

// Protected — full details
router.get("/details", verifyToken, (req, res) => {
    res.json(counsellors);
});

export default router;