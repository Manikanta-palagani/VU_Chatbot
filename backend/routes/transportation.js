import express from "express";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

const transportData = {
    totalBuses: 40,
    studentsServed: 2500,
    routes: [
        "Guntur", "Vijayawada", "Mangalagiri", "Bypass Mangalagiri", "Kaja",
        "Revendrapadu", "Dugirala Main Road", "Tenali", "Chilakaluripeta",
        "Bapatla", "Ponnur", "Battiprolu", "Cherukupalli", "Repalle",
        "Vellaturu", "Donepudi", "Kolluru", "Vemuru", "Jampani",
        "Pedaravuru", "Amaravathi", "14th Mile Stone", "Tadikonda X Road"
    ],
    additional: {
        cars: 10,
        emergencyVehicles: "24/7 emergency vehicle available"
    },
    coordinators: [
        { name: "Mr. T. Sarath", phone: "98663 99795" },
        { name: "Mr. A. Uma Maheswara Rao", phone: "88861 57772" }
    ],
    hostel: {
        ac: { fee: 135000, registration: 5000, total: 140000 },
        nonAc: { fee: 105000, registration: 5000, total: 110000 }
    }
};

router.get("/", verifyToken, (req, res) => {
    res.json(transportData);
});

export default router;