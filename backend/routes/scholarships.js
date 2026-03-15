import express from "express";
const router = express.Router();

const scholarshipData = {
    overview: "Vignan University provides merit-based scholarships to students admitted to B.Tech, B.Pharmacy, and B.Sc (Hons.) Agriculture programs. Scholarships are awarded based on entrance exam performance and academic achievements.",
    tiers: [
        { percent: 75, label: "Gold Scholarship", color: "#f59e0b" },
        { percent: 50, label: "Silver Scholarship", color: "#94a3b8" },
        { percent: 25, label: "Bronze Scholarship", color: "#b45309" },
        { percent: 10, label: "Merit Scholarship", color: "#3b82f6" }
    ],
    vsat: {
        name: "V-SAT Rank Based Scholarships",
        description: "Based on rank in Vignan's Scholastic Aptitude Test",
        criteria: [
            { range: "Rank 1 – 50", scholarship: 75 },
            { range: "Rank 51 – 200", scholarship: 50 },
            { range: "Rank 201 – 2000", scholarship: 25 }
        ]
    },
    jeeMain: {
        name: "JEE Main Percentile Scholarships",
        description: "Based on percentile score in JEE Main",
        criteria: [
            { range: "Above 95 percentile", scholarship: 75 },
            { range: "89 – 94.9 percentile", scholarship: 50 },
            { range: "80 – 88.9 percentile", scholarship: 25 },
            { range: "70 – 79.9 percentile", scholarship: 10 }
        ]
    },
    eamcet: {
        name: "AP/TS EAMCET Rank Based Scholarships",
        mpc: {
            label: "MPC Stream",
            criteria: [
                { range: "Rank below 10,000", scholarship: 75 },
                { range: "Rank 10,001 – 20,000", scholarship: 50 },
                { range: "Rank 20,001 – 35,000", scholarship: 25 },
                { range: "Rank 35,001 – 40,000", scholarship: 10 }
            ]
        },
        bipc: {
            label: "BiPC Stream",
            criteria: [
                { range: "Rank below 4,000", scholarship: 75 },
                { range: "Rank 4,001 – 10,000", scholarship: 50 },
                { range: "Rank 10,001 – 25,000", scholarship: 25 },
                { range: "Rank 25,001 – 35,000", scholarship: 10 }
            ]
        }
    },
    intermediate: {
        name: "Intermediate Merit Scholarships",
        cbse: {
            label: "CBSE Students",
            criteria: [
                { range: "Marks above 450", scholarship: 50 },
                { range: "Marks 425 – 449", scholarship: 25 },
                { range: "Marks 375 – 424", scholarship: 10 }
            ]
        },
        apTs: {
            label: "AP / TS Intermediate Students",
            criteria: [
                { range: "Marks above 970", scholarship: 50 },
                { range: "Marks 950 – 969", scholarship: 25 },
                { range: "Marks 920 – 949", scholarship: 10 }
            ]
        }
    },
    note: "Scholarships cover the specified percentage of annual tuition fee. Admission fee and hostel fee are not covered under scholarship benefits."
};

router.get("/", (req, res) => {
    res.json(scholarshipData);
});

// Calculator endpoint: POST { examType, score } → { scholarship }
router.post("/calculate", (req, res) => {
    const { examType, score, stream } = req.body;
    let scholarship = 0;
    let message = "No scholarship applicable for the given score.";

    if (examType === "vsat") {
        const rank = parseInt(score);
        if (rank <= 50) scholarship = 75;
        else if (rank <= 200) scholarship = 50;
        else if (rank <= 2000) scholarship = 25;
    } else if (examType === "jee") {
        const percentile = parseFloat(score);
        if (percentile > 95) scholarship = 75;
        else if (percentile >= 89) scholarship = 50;
        else if (percentile >= 80) scholarship = 25;
        else if (percentile >= 70) scholarship = 10;
    } else if (examType === "eamcet_mpc") {
        const rank = parseInt(score);
        if (rank < 10000) scholarship = 75;
        else if (rank <= 20000) scholarship = 50;
        else if (rank <= 35000) scholarship = 25;
        else if (rank <= 40000) scholarship = 10;
    } else if (examType === "eamcet_bipc") {
        const rank = parseInt(score);
        if (rank < 4000) scholarship = 75;
        else if (rank <= 10000) scholarship = 50;
        else if (rank <= 25000) scholarship = 25;
        else if (rank <= 35000) scholarship = 10;
    } else if (examType === "cbse") {
        const marks = parseInt(score);
        if (marks > 450) scholarship = 50;
        else if (marks >= 425) scholarship = 25;
        else if (marks >= 375) scholarship = 10;
    } else if (examType === "apts_inter") {
        const marks = parseInt(score);
        if (marks > 970) scholarship = 50;
        else if (marks >= 950) scholarship = 25;
        else if (marks >= 920) scholarship = 10;
    }

    if (scholarship > 0) {
        message = `Congratulations! You are eligible for a ${scholarship}% tuition fee scholarship.`;
    }

    res.json({ scholarship, message });
});

export default router;
