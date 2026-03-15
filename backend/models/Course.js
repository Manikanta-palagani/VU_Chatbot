import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String }, // "all", "cse", "ece", "mech" etc.
    description: { type: String },
    duration: { type: String },
    seats: { type: Number, default: 30 },
});

export default mongoose.model("Course", courseSchema);