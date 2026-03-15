import express from "express";
const router = express.Router();

const academicData = {
    creditSystem: {
        name: "Choice Based Credit System (CBCS)",
        regulation: "R22 / R22.1 (aligned with NEP-2020)",
        description: "Students earn credits through different academic components including core subjects, electives, lab courses, projects, and internships.",
        definition: [
            { type: "Lecture", credits: "1 credit = 1 hour/week" },
            { type: "Lab / Practical", credits: "1 credit = 2 hours/week" }
        ],
        components: ["Core Subjects", "Department Electives", "Open Electives", "Laboratory Courses", "Mini Projects", "Major Projects", "Internships", "Industry-Interface Courses"]
    },
    programs: [
        { name: "B.Tech (4 Years / 8 Semesters)", credits: "160 – 180 credits", note: "Varies by specialization; Honours/Minor require additional credits" },
        { name: "M.Tech (2 Years)", credits: "68 credits", note: "Additional 12 credits available for specialized certifications" },
        { name: "B.Sc (Hons.) Agriculture (4 Years)", credits: "~189 credits", note: "Includes coursework, lab training, fieldwork, and research projects" }
    ],
    honorsMinor: {
        honors: "B.Tech with Honours: advanced courses + research-based learning activities",
        minor: "Minor specialization in another discipline to gain secondary field knowledge",
        note: "Both require additional academic credits beyond regular program requirements"
    },
    academicCalendar: {
        structure: "Each academic year consists of two semesters: Semester I and Semester II",
        semesterFlow: [
            { phase: "Fee Payment & Registration", desc: "Students pay tuition and register for courses before semester commencement" },
            { phase: "Module 1 (M1)", desc: "First portion of syllabus — lectures, tutorials, and lab sessions" },
            { phase: "M1 Assessments (M1 Targets)", desc: "Internal evaluations covering Module 1 content" },
            { phase: "Module 2 (M2)", desc: "Remaining syllabus — continued lectures, lab sessions, and activities" },
            { phase: "M2 Assessments (M2 Targets)", desc: "Internal evaluations covering Module 2 content" },
            { phase: "Preparation Period", desc: "Regular classes suspended; students revise full syllabus with faculty support" },
            { phase: "Summative Assessment", desc: "End-semester final examinations — overall learning outcome evaluation" }
        ],
        holidays: ["Independence Day", "Vinayaka Chavithi", "Gandhi Jayanti", "Diwali", "Christmas", "Pongal", "Republic Day", "Ugadi", "Bakrid", "Mahashivaratri"]
    },
    specialSemesters: {
        summer: {
            name: "Summer Semester",
            purpose: ["Repeat previously failed courses", "Improve academic performance", "Complete additional courses"],
            maxCredits: 12
        },
        spillover: {
            name: "Spillover Semester",
            desc: "For students unable to complete required credits within regular duration",
            maxDuration: "8 years (maximum permissible duration for B.Tech)"
        }
    },
    registrationProcedure: [
        { step: 1, action: "Pay tuition fee via bank challan or online payment through the university website" },
        { step: 2, action: "Bank retains two challan copies; student receives stamped copy as proof" },
        { step: 3, action: "Finance Office verifies payment and sends SMS confirmation" },
        { step: 4, action: "Approach department for subject registration after fee clearance" },
        { step: 5, action: "Show SMS confirmation or stamped receipt to department" },
        { step: 6, action: "Collect and fill the course registration form" },
        { step: 7, action: "Submit completed form to academic counselor or faculty advisor" },
        { step: 8, action: "Receive SMS confirmation of registered subjects" }
    ],
    importantNotes: [
        "Registration must be completed before the last date to ensure attendance is counted from day one",
        "Late registration may result in missed attendance records",
        "Deferred payment schedules require Finance Officer approval",
        "Registration details available on the university student portal"
    ]
};

router.get("/", (req, res) => {
    res.json(academicData);
});

export default router;
