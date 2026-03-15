import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import User from "./models/User.js";
import Course from "./models/Course.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

// Seed students
await User.deleteMany({});
await User.insertMany([
    { studentId: "231FA04B53", name: "Raja Sameer Reddy", email: "sameerreddy@gmail.com", branch: "cse", year: 3 },
    { studentId: "231FA14420", name: "Varun Stephen", email: "varuns421@gmail.com", branch: "ece", year: 3 },
    { studentId: "251FA25B53", name: "Mounika Singh", email: "singhmounika@gmail.com", branch: "mech", year: 1 },
]);

// Seed extra courses
await Course.deleteMany({});
await Course.insertMany([
    // All branches
    { name: "French Language", category: "all", description: "Beginner to intermediate French", duration: "6 months" },
    { name: "Japanese Language", category: "all", description: "Basic Japanese communication", duration: "6 months" },
    { name: "UPSC Preparation", category: "all", description: "Civil services exam coaching", duration: "12 months" },
    { name: "Public Speaking", category: "all", description: "Communication and presentation skills", duration: "3 months" },
    // CSE
    { name: "IoT Development", category: "cse", description: "Internet of Things practical course", duration: "4 months" },
    { name: "Robotics", category: "cse", description: "Robotics programming and hardware", duration: "4 months" },
    { name: "SAP Fundamentals", category: "cse", description: "SAP ERP basics for developers", duration: "3 months" },
    { name: "Next.js", category: "cse", description: "Full stack React framework", duration: "2 months" },
    { name: "Flutter Development", category: "cse", description: "Cross platform mobile development", duration: "3 months" },
    // ECE
    { name: "Web Development", category: "ece", description: "HTML, CSS, JS fundamentals", duration: "3 months" },
    { name: "Computer Networks", category: "ece", description: "Networking fundamentals and protocols", duration: "3 months" },
    // MECH
    { name: "Robotics", category: "mech", description: "Mechanical robotics and automation", duration: "4 months" },
    { name: "CAD/CAM", category: "mech", description: "Computer aided design and manufacturing", duration: "3 months" },
    { name: "3D Printing", category: "mech", description: "Additive manufacturing techniques", duration: "2 months" },
]);

console.log("Database seeded successfully!");
mongoose.disconnect();