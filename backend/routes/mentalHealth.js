import express from "express";
const router = express.Router();

const mentalHealthData = {
    overview: "Vignan's University recognizes the importance of mental health and emotional well-being. The university provides a supportive campus environment where students can seek confidential help for academic stress, personal challenges, or emotional difficulties.",
    counsellingChannels: [
        { method: "Walk-in", description: "Visit the Student Welfare Block during working hours", icon: "🏢" },
        { method: "Faculty Advisor", description: "Request assistance through your faculty advisor or mentor", icon: "👨‍🏫" },
        { method: "Student Affairs Office", description: "Contact the Student Affairs Office directly", icon: "📋" },
        { method: "Email Counsellor", description: "Reach out to a counsellor via their official email", icon: "📧" },
        { method: "Student Portal", description: "Book via Student Portal: Student Services → Counselling", icon: "💻" }
    ],
    counsellingProcess: [
        { step: 1, title: "One-to-One Session", desc: "Private, confidential meeting with a professional counsellor" },
        { step: 2, title: "Academic Guidance", desc: "Strategies for improving academic performance and managing workload" },
        { step: 3, title: "Personal Support", desc: "Discussion of personal and emotional challenges in a safe space" },
        { step: 4, title: "Career Planning", desc: "Life and career guidance for future planning" }
    ],
    wellnessActivities: [
        { name: "Sports & Recreation", desc: "Cricket, football, basketball, volleyball, indoor games", icon: "⚽" },
        { name: "Cultural Programs", desc: "Festivals, performances, and extracurricular activities", icon: "🎭" },
        { name: "Yoga & Wellness", desc: "Structured yoga and mindfulness sessions", icon: "🧘" },
        { name: "Student Clubs", desc: "Join clubs for group activities and social connections", icon: "👥" }
    ],
    stressResources: [
        "Maintain a healthy balance between academics and personal life",
        "Use time management techniques to plan your study schedule",
        "Talk to faculty mentors when experiencing academic difficulties",
        "Participate in recreational and social activities on campus",
        "Make use of the university library and digital resources for study support"
    ],
    crisisSupport: [
        { name: "iCall", number: "9152987821", available: "24/7", type: "National Helpline" },
        { name: "Vandrevala Foundation", number: "1860-2662-345", available: "24/7", type: "Mental Health Helpline" },
        { name: "University Student Affairs", number: "+91-863-2344700 Ext. 200", available: "Working Hours", type: "Campus Support" }
    ],
    campusFacilities: [
        { name: "Medical Centre", desc: "First aid and emergency medical assistance on campus", icon: "🏥" },
        { name: "24/7 Emergency Vehicle", desc: "Emergency transport available round the clock", icon: "🚑" },
        { name: "Hostel Support", desc: "Hostel wardens available for resident student welfare", icon: "🏠" }
    ]
};

router.get("/", (req, res) => {
    res.json(mentalHealthData);
});

export default router;
