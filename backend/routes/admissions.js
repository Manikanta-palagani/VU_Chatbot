import express from "express";
const router = express.Router();

const admissionsData = {
    overview: "Vignan's Foundation for Science, Technology and Research (VFSTR) — a Deemed to be University located at Vadlamudi, Guntur, Andhra Pradesh — offers undergraduate and postgraduate programs across Engineering, Science, Agriculture, Pharmacy, Business, Law, and Education.",
    eligibility: [
        "Must have passed Intermediate (10+2) or an equivalent examination",
        "Minimum 60% aggregate marks in the qualifying examination",
        "Born on or after 1 July 2005",
        "Students awaiting qualifying exam results are also eligible to apply",
        "Two-year Agriculture Diploma holders are eligible for B.Sc (Hons.) Agriculture"
    ],
    entranceExams: [
        { name: "V-SAT", fullName: "Vignan's Scholastic Aptitude Test", priority: "Primary", note: "Online all-India entrance exam conducted by Vignan University" },
        { name: "AP EAMCET", fullName: "AP Engineering Agriculture & Medical Common Entrance Test", priority: "Accepted" },
        { name: "TS EAMCET", fullName: "TS Engineering Agriculture & Medical Common Entrance Test", priority: "Accepted" },
        { name: "JEE Main", fullName: "Joint Entrance Examination Main", priority: "Accepted" },
        { name: "JEE Advanced", fullName: "Joint Entrance Examination Advanced", priority: "Accepted" }
    ],
    vsatStreams: {
        mpc: {
            subjects: ["Physics", "Chemistry", "Mathematics", "English or Aptitude"],
            eligible: ["All B.Tech programs", "B.Sc (Hons.) Agriculture", "B.Pharmacy"]
        },
        bipc: {
            subjects: ["Physics", "Chemistry", "Biology", "English or Aptitude"],
            eligible: ["B.Tech Biotechnology", "B.Tech Bioinformatics", "B.Tech Biomedical Engineering", "B.Tech Food Technology", "B.Sc (Hons.) Agriculture", "B.Pharmacy"]
        }
    },
    applicationCategories: {
        catA: "Admission via V-SAT, AP/TS EAMCET, JEE Main/Advanced. Lower tuition fee applicable.",
        catB: "Open to candidates with 60%+ in Intermediate from AP/TS boards. Higher tuition fee applicable."
    },
    procedure: {
        online: [
            "Visit the official Vignan University admission website",
            "Fill out the V-SAT online application form",
            "Enter required personal and academic details",
            "Pay the application fee online",
            "Submit the application form"
        ],
        offline: [
            "Download the V-SAT application form",
            "Fill in the application form with required details",
            "Attach a Demand Draft of ₹1,200 in favour of 'VFSTR Application Account', payable at Guntur",
            "Write your name and address on the reverse of the Demand Draft",
            "Send the completed form to the university admissions office"
        ]
    },
    applicationFee: "₹1,200",
    offlineAvailability: {
        note: "Application forms available in person at Indian Banks in Andhra Pradesh and Telangana, Vignan Schools, and Vignan Colleges",
        cities: ["Guntur", "Hyderabad", "Eluru", "Rajahmundry", "Visakhapatnam", "Ongole"]
    },
    contact: {
        address: "Dean – Admissions, Vignan's Foundation for Science, Technology and Research (Deemed to be University), Vadlamudi, Guntur – 522213, Andhra Pradesh, India",
        phones: ["+91 863 2344777", "+91 863 2344778", "+91 7799 427427"],
        tollFree: "1800-425-2529"
    }
};

router.get("/", (req, res) => {
    res.json(admissionsData);
});

export default router;
