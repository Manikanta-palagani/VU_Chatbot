import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";

// Force Node.js to use Google's public DNS to resolve MongoDB Atlas SRV records
// This fixes querySrv ECONNREFUSED on restrictive networks
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import authRoutes from "./routes/auth.js";
import chatRoutes from "./routes/chat.js";
import profileRoutes from "./routes/profile.js";
import coursesRoutes from "./routes/courses.js";
import applicationsRoutes from "./routes/applications.js";
import counsellorsRoutes from "./routes/counsellors.js";
import transportationRoutes from "./routes/transportation.js";
import admissionsRoutes from "./routes/admissions.js";
import scholarshipsRoutes from "./routes/scholarships.js";
import mentalHealthRoutes from "./routes/mentalHealth.js";
import academicRoutes from "./routes/academic.js";

dotenv.config();
const app = express();

app.use(cors({
    origin: (origin, callback) => {
        // Allow any localhost port (dev) or the configured CLIENT_URL (prod)
        if (!origin || origin.startsWith("http://localhost") || origin === process.env.CLIENT_URL) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/courses", coursesRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/counsellors", counsellorsRoutes);
app.use("/api/transportation", transportationRoutes);
app.use("/api/admissions", admissionsRoutes);
app.use("/api/scholarships", scholarshipsRoutes);
app.use("/api/mental-health", mentalHealthRoutes);
app.use("/api/academic", academicRoutes);

// Connect to MongoDB once (works for both serverless cold-starts and local dev)
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        // Only start a local server when NOT on Vercel
        if (!process.env.VERCEL && process.env.PORT) {
            app.listen(process.env.PORT, () =>
                console.log(`Server running on port ${process.env.PORT}`)
            );
        }
    })
    .catch((err) => console.error("MongoDB error:", err));

// Export app for Vercel serverless
export default app;