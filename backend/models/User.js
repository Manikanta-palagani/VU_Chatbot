import mongoose from "mongoose";

const semesterSchema = new mongoose.Schema({
    semester: { type: Number },          // e.g. 1, 2, 3 ...
    sgpa: { type: Number },
    internals: [{ subject: String, marks: Number, maxMarks: { type: Number, default: 100 } }],
    backlogs: { type: Number, default: 0 },
}, { _id: false });

const userSchema = new mongoose.Schema({
    // ── Auth / Identity ───────────────────────────────────────────────────────
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    studentId: { type: String, required: true, unique: true, uppercase: true, trim: true },
    password: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    otp: { type: String, default: "" },
    otpExpiry: { type: Date },

    // ── Personal Info ─────────────────────────────────────────────────────────
    name: { type: String, required: true },
    phone: { type: String, default: "" },
    gender: { type: String, enum: ["Male", "Female", "Other", ""], default: "" },
    dateOfBirth: { type: Date },
    nationality: { type: String, default: "Indian" },
    profilePhoto: { type: String, default: "" },        // base64 or URL

    // ── Address ───────────────────────────────────────────────────────────────
    address: {
        street: { type: String, default: "" },
        city: { type: String, default: "" },
        state: { type: String, default: "" },
        pincode: { type: String, default: "" },
        country: { type: String, default: "India" },
    },

    // ── Academic ──────────────────────────────────────────────────────────────
    branch: { type: String, required: true },           // e.g. "CSE", "ECE"
    course: { type: String, default: "" },              // e.g. "B.Tech – AI & ML"
    section: { type: String, default: "" },             // e.g. "A", "B"
    year: { type: Number, required: true },             // 1–4
    semester: { type: Number, default: 1 },             // current semester (1–8)
    cgpa: { type: Number, default: 0 },
    attendance: { type: Number, default: 0 },           // overall % (0–100)
    semesters: [semesterSchema],                        // per-semester records
    backlogs: { type: Number, default: 0 },             // active backlogs
    admissionYear: { type: Number },                    // e.g. 2022
    graduationYear: { type: Number },                   // e.g. 2026

    // ── Campus ───────────────────────────────────────────────────────────────
    hostelResident: { type: Boolean, default: false },
    hostelBlock: { type: String, default: "" },         // e.g. "Block-C"
    busRoute: { type: String, default: "" },            // e.g. "Route 7 – Guntur"
    scholarshipName: { type: String, default: "" },     // scholarship if any

    // ── Guardian ─────────────────────────────────────────────────────────────
    parentName: { type: String, default: "" },
    parentPhone: { type: String, default: "" },
    parentRelation: { type: String, default: "" },      // Father / Mother / Guardian

    // ── Roles / Flags ─────────────────────────────────────────────────────────
    role: { type: String, enum: ["student", "faculty", "admin"], default: "student" },
    isActive: { type: Boolean, default: true },

}, { timestamps: true });

export default mongoose.model("User", userSchema);