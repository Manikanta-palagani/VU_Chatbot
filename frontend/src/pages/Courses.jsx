import { useState } from "react";

const programs = [
    {
        category: "B.Tech — CS & Emerging Tech", duration: "4 Years",
        icon: "💻", accent: "#2563eb",
        courses: [
            "Artificial Intelligence and Machine Learning", "Cyber Security",
            "Computer Science and Engineering", "Computer Science and Business Systems",
            "Data Science", "Internet of Things", "Information Technology"
        ],
        fees: { catA: "₹2,60,000/yr", catB: "₹3,60,000/yr" },
        details: {
            highlights: ["Industry-aligned curriculum", "AI/ML labs & cloud infrastructure", "100% placement assistance", "IBM & Google certifications"],
            careers: ["Software Engineer", "Data Scientist", "AI Researcher", "Cybersecurity Analyst", "Cloud Architect"],
            intake: 120,
        }
    },
    {
        category: "B.Tech — Electronics & Electrical", duration: "4 Years",
        icon: "📡", accent: "#7c3aed",
        courses: [
            "Electronics and Communication Engineering", "Electrical and Electronics Engineering",
            "Electronics Engineering (VLSI Design and Technology)"
        ],
        fees: { catA: "₹1,80,000/yr", catB: "₹2,80,000/yr" },
        details: {
            highlights: ["State-of-the-art ECE labs", "VLSI design training", "Industry internships", "IEEE student chapter"],
            careers: ["VLSI Design Engineer", "Embedded Systems Developer", "Telecom Engineer", "IoT Specialist"],
            intake: 60,
        }
    },
    {
        category: "B.Tech — Core Engineering", duration: "4 Years",
        icon: "⚙️", accent: "#ea580c",
        courses: [
            "Mechanical Engineering", "Civil Engineering", "Chemical Engineering",
            "Agricultural Engineering", "Robotics and Automation"
        ],
        fees: { catA: "₹1,00,000/yr", catB: "₹2,00,000/yr" },
        details: {
            highlights: ["Well-equipped workshops", "CAD/CAM labs", "Industry visits", "Government project exposure"],
            careers: ["Mechanical Engineer", "Civil & Structural Engineer", "Process Engineer", "Robotics Engineer"],
            intake: 60,
        }
    },
    {
        category: "B.Tech — Specialized", duration: "4 Years",
        icon: "🔬", accent: "#059669",
        courses: [
            "Biotechnology", "Biomedical Engineering", "Bioinformatics",
            "Food Technology", "Textile Technology", "Technical Textiles"
        ],
        fees: { catA: "₹1,80,000/yr", catB: "₹2,80,000/yr" },
        details: {
            highlights: ["Biotech & genomics labs", "Hospital tie-ups for Biomedical", "Industry-sponsored research", "Patent filing support"],
            careers: ["Biotechnologist", "Biomedical Devices Engineer", "Food Technologist", "Research Scientist"],
            intake: 30,
        }
    },
    {
        category: "Other UG Programs", duration: "3–4 Years",
        icon: "📖", accent: "#db2777",
        courses: [
            "B.Pharmacy (4 Yrs)", "BCA (3 Yrs)", "B.Sc (Hons.) Agriculture (4 Yrs)",
            "BBA / BBA (Hons.) (3–4 Yrs)", "BA LLB Hons. (5 Yrs)", "BBA LLB Hons. (5 Yrs)",
            "B.A B.Ed. (4 Yrs)", "B.Sc B.Ed. (4 Yrs)"
        ],
        fees: { catA: "₹80,000–₹1,80,000/yr", catB: "₹1,60,000–₹2,80,000/yr" },
        details: {
            highlights: ["Pharmacy council approved", "Moot court & law library", "Agriculture research farm", "Teaching practice schools"],
            careers: ["Pharmacist", "Lawyer", "Agricultural Officer", "Business Analyst", "Educator"],
            intake: 60,
        }
    },
    {
        category: "B.Sc Programs", duration: "3 Years",
        icon: "🧪", accent: "#0891b2",
        courses: [
            "Psychology", "Data Science", "Actuarial Science", "Mathematics, Statistics & CS"
        ],
        fees: { catA: "₹80,000/yr", catB: "—" },
        details: {
            highlights: ["Psychology & behavioural labs", "Data analytics tools (R, Python)", "Actuarial exam prep", "Small batch sizes for personalised attention"],
            careers: ["Psychologist", "Data Analyst", "Actuary", "Statistician", "Research Associate"],
            intake: 30,
        }
    },
    {
        category: "Postgraduate Programs", duration: "2 Years",
        icon: "🎓", accent: "#1e3a5f",
        courses: ["MBA", "MCA", "M.Tech"],
        fees: { catA: "₹1,00,000–₹2,00,000/yr", catB: "₹2,00,000–₹2,60,000/yr" },
        details: {
            highlights: ["MBA with dual specialisations", "Industry mentorship program", "Research publications support", "Startup incubation centre access"],
            careers: ["Product Manager", "Software Architect", "Research Engineer", "Business Consultant"],
            intake: 60,
        }
    },
];

export default function Courses() {
    const [active, setActive] = useState(null);
    const [detail, setDetail] = useState(null);

    if (detail !== null) {
        const p = programs[detail];
        return (
            <div style={ds.page}>
                {/* Detail hero */}
                <div style={{ ...ds.detailHero, background: `linear-gradient(135deg, ${p.accent}22, ${p.accent}11)`, borderBottom: `3px solid ${p.accent}` }}>
                    <button onClick={() => setDetail(null)} style={ds.backBtn}>← Back to Programs</button>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1rem" }}>
                        <div style={{ ...ds.bigIcon, background: p.accent }}>{p.icon}</div>
                        <div>
                            <h1 style={{ ...ds.detailTitle, color: p.accent }}>{p.category}</h1>
                            <span style={ds.durationBadge}>⏱ {p.duration} · Intake: {p.details.intake} seats</span>
                        </div>
                    </div>
                </div>

                <div style={ds.contentWrap}>
                    {/* Fees */}
                    <div style={ds.feesRow}>
                        <div style={ds.feeCard}>
                            <div style={ds.feeLabel}>Category A Fee</div>
                            <div style={{ ...ds.feeValue, color: "#166534" }}>{p.fees.catA}</div>
                        </div>
                        {p.fees.catB !== "—" && (
                            <div style={ds.feeCard}>
                                <div style={ds.feeLabel}>Category B Fee</div>
                                <div style={{ ...ds.feeValue, color: "#854d0e" }}>{p.fees.catB}</div>
                            </div>
                        )}
                    </div>

                    {/* Courses offered */}
                    <div style={ds.card}>
                        <h3 style={{ ...ds.sectionHead, color: p.accent }}>📚 Specialisations / Courses</h3>
                        <div style={ds.courseGrid}>
                            {p.courses.map((c, i) => (
                                <div key={i} style={{ ...ds.coursePill, borderColor: p.accent, color: p.accent, background: `${p.accent}11` }}>
                                    {c}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Highlights */}
                    <div style={ds.card}>
                        <h3 style={{ ...ds.sectionHead, color: p.accent }}>✨ Program Highlights</h3>
                        <div style={ds.highlightGrid}>
                            {p.details.highlights.map((h, i) => (
                                <div key={i} style={{ ...ds.highlightItem, borderLeft: `4px solid ${p.accent}` }}>
                                    ✅ {h}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Career paths */}
                    <div style={ds.card}>
                        <h3 style={{ ...ds.sectionHead, color: p.accent }}>🚀 Career Opportunities</h3>
                        <div style={ds.careerList}>
                            {p.details.careers.map((c, i) => (
                                <div key={i} style={{ ...ds.careerPill, background: p.accent }}>
                                    {c}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={ds.ctaRow}>
                        <a href="/admissions" style={{ ...ds.ctaBtn, background: p.accent }}>Apply Now →</a>
                        <a href="/scholarships" style={ds.ctaOutline}>Check Scholarships</a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Programs Offered</h1>
                <p style={styles.sub}>Explore all undergraduate and postgraduate programs at Vignan University</p>
            </div>

            <div style={styles.eligBox}>
                <h3 style={styles.eligTitle}>📋 Eligibility & Admission</h3>
                <p style={styles.eligText}>10+2 with minimum 60% aggregate. Admission via <strong>V-SAT</strong> (Vignan's Scholastic Aptitude Test) or AP/TS EAMCET, JEE Main/Advanced. Students born on or after 1 July 2005 are eligible.</p>
            </div>

            <div style={styles.grid}>
                {programs.map((p, i) => (
                    <div key={i} style={{ ...styles.card, borderTop: `4px solid ${p.accent}` }}>
                        <div style={styles.cardHeader} onClick={() => setActive(active === i ? null : i)}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                                <span style={{ fontSize: "1.4rem" }}>{p.icon}</span>
                                <div>
                                    <h3 style={styles.cardTitle}>{p.category}</h3>
                                    <span style={styles.duration}>⏱ {p.duration}</span>
                                </div>
                            </div>
                            <span style={styles.toggle}>{active === i ? "▲" : "▼"}</span>
                        </div>

                        <div style={styles.fees}>
                            <span style={styles.feeTag}>Cat A: {p.fees.catA}</span>
                            {p.fees.catB !== "—" && <span style={styles.feeTagB}>Cat B: {p.fees.catB}</span>}
                        </div>

                        {active === i && (
                            <ul style={styles.courseList}>
                                {p.courses.map((c, j) => <li key={j} style={styles.courseItem}>• {c}</li>)}
                            </ul>
                        )}

                        <button onClick={() => setDetail(i)} style={{ ...styles.detailBtn, background: p.accent }}>
                            View Full Details →
                        </button>
                    </div>
                ))}
            </div>

            <div style={styles.hostelBox}>
                <h3 style={styles.eligTitle}>🏠 Hostel Fees</h3>
                <div style={styles.hostelGrid}>
                    <div style={styles.hostelCard}>
                        <h4>AC Rooms</h4>
                        <p>₹1,35,000/yr + ₹5,000 registration</p>
                        <strong>Total: ₹1,40,000/yr</strong>
                    </div>
                    <div style={styles.hostelCard}>
                        <h4>Non-AC Rooms</h4>
                        <p>₹1,05,000/yr + ₹5,000 registration</p>
                        <strong>Total: ₹1,10,000/yr</strong>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { maxWidth: "1100px", margin: "0 auto", padding: "2rem" },
    header: { textAlign: "center", marginBottom: "2rem" },
    title: { fontSize: "2rem", fontWeight: 800, color: "#1e3a5f" },
    sub: { color: "#64748b", marginTop: "0.5rem" },
    eligBox: { background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "12px", padding: "1.5rem", marginBottom: "2rem" },
    eligTitle: { fontSize: "1.1rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "0.5rem" },
    eligText: { color: "#475569", lineHeight: 1.7, fontSize: "0.95rem" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" },
    card: { background: "#fff", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "0.75rem" },
    cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", cursor: "pointer" },
    cardTitle: { fontSize: "1rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "2px" },
    duration: { fontSize: "0.8rem", color: "#64748b" },
    toggle: { color: "#94a3b8", fontSize: "0.8rem" },
    fees: { display: "flex", gap: "0.5rem", flexWrap: "wrap" },
    feeTag: { background: "#dcfce7", color: "#166534", padding: "3px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: 600 },
    feeTagB: { background: "#fef9c3", color: "#854d0e", padding: "3px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: 600 },
    courseList: { listStyle: "none", borderTop: "1px solid #f1f5f9", paddingTop: "0.75rem" },
    courseItem: { color: "#475569", fontSize: "0.9rem", marginBottom: "6px" },
    detailBtn: { color: "#fff", border: "none", padding: "10px 16px", borderRadius: "8px", cursor: "pointer", fontWeight: 700, fontSize: "0.88rem", marginTop: "auto", transition: "opacity 0.2s" },
    hostelBox: { background: "#f8fafc", borderRadius: "12px", padding: "1.5rem", marginTop: "2rem" },
    hostelGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" },
    hostelCard: { background: "#fff", padding: "1.25rem", borderRadius: "10px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", lineHeight: 1.8 },
};

const ds = {
    page: { minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', sans-serif" },
    detailHero: { padding: "2.5rem 2rem", maxWidth: "900px", margin: "0 auto" },
    backBtn: { background: "none", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "6px 16px", cursor: "pointer", color: "#475569", fontSize: "0.88rem" },
    bigIcon: { width: 56, height: 56, borderRadius: "14px", color: "#fff", fontSize: "1.8rem", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
    detailTitle: { fontSize: "1.75rem", fontWeight: 900, marginBottom: "4px" },
    durationBadge: { fontSize: "0.85rem", color: "#64748b", fontWeight: 600 },
    contentWrap: { maxWidth: "900px", margin: "0 auto", padding: "1.5rem 2rem" },
    feesRow: { display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" },
    feeCard: { background: "#fff", borderRadius: "12px", padding: "1.25rem 1.75rem", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", flex: 1, minWidth: 160 },
    feeLabel: { fontSize: "0.75rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", marginBottom: "4px" },
    feeValue: { fontSize: "1.3rem", fontWeight: 900 },
    card: { background: "#fff", borderRadius: "14px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", marginBottom: "1.25rem" },
    sectionHead: { fontSize: "1.1rem", fontWeight: 800, marginBottom: "1rem" },
    courseGrid: { display: "flex", flexWrap: "wrap", gap: "0.6rem" },
    coursePill: { border: "1.5px solid", borderRadius: "20px", padding: "5px 14px", fontSize: "0.82rem", fontWeight: 600 },
    highlightGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.75rem" },
    highlightItem: { background: "#f8fafc", padding: "10px 14px", borderRadius: "8px", fontSize: "0.88rem", color: "#374151", lineHeight: 1.5 },
    careerList: { display: "flex", flexWrap: "wrap", gap: "0.6rem" },
    careerPill: { color: "#fff", borderRadius: "20px", padding: "6px 16px", fontSize: "0.82rem", fontWeight: 700 },
    ctaRow: { display: "flex", gap: "1rem", marginTop: "0.5rem", flexWrap: "wrap" },
    ctaBtn: { color: "#fff", border: "none", padding: "12px 28px", borderRadius: "10px", cursor: "pointer", fontWeight: 700, fontSize: "0.95rem", textDecoration: "none", display: "inline-block" },
    ctaOutline: { background: "transparent", border: "2px solid #1e3a5f", color: "#1e3a5f", padding: "12px 28px", borderRadius: "10px", fontWeight: 700, fontSize: "0.95rem", textDecoration: "none", display: "inline-block" },
};