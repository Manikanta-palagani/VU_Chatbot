import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const features = [
    { icon: "📚", title: "Programs & Courses", desc: "Explore 40+ undergraduate and postgraduate programs across engineering, science, law, and more.", link: "/courses" },
    { icon: "🎓", title: "Admissions", desc: "V-SAT, AP/TS EAMCET, JEE — eligibility criteria, application procedure, and contact details.", link: "/admissions" },
    { icon: "💰", title: "Scholarships", desc: "Earn up to 75% tuition fee scholarship based on V-SAT rank, JEE percentile, or EAMCET rank.", link: "/scholarships" },
    { icon: "📅", title: "Academic Guide", desc: "CBCS credit system, module structure, semester calendar, and course registration walkthrough.", link: "/academic" },
    { icon: "🧠", title: "Mental Health", desc: "Confidential counselling, stress management resources, and 24/7 crisis helplines for students.", link: "/mental-health" },
    { icon: "🤝", title: "Counsellors", desc: "Professional counsellors available for academic stress, anxiety, and personal challenges.", link: "/counsellors" },
    { icon: "🚌", title: "Transportation", desc: "40 buses across 23+ routes covering Guntur, Vijayawada, and surrounding areas.", link: "/transportation" },
    { icon: "📋", title: "Applications", desc: "Apply for extra courses like French, Japanese, UPSC prep, IoT, Flutter, and more.", link: "/applications" },
];

const stats = [
    { value: "40+", label: "Programs Offered" },
    { value: "20,000+", label: "Students Enrolled" },
    { value: "75%", label: "Top Scholarship" },
    { value: "40", label: "Campus Buses" },
    { value: "24/7", label: "Emergency Support" },
    { value: "189", label: "Max Credits (Agri)" },
];

export default function Home() {
    const { isLoggedIn, user } = useAuth();

    return (
        <div>
            {/* Hero */}
            <div style={styles.hero}>
                <div style={styles.heroContent}>
                    <div style={styles.heroBadge}>🏛️ Deemed University — NAAC Accredited</div>
                    <h1 style={styles.heroTitle}>
                        {isLoggedIn ? `Welcome back, ${user?.name?.split(" ")[0]} 👋` : "Vignan University"}
                    </h1>
                    <p style={styles.heroSub}>
                        Vignan's Foundation for Science, Technology and Research — empowering students with knowledge, skills, and values since decades.
                    </p>
                    {!isLoggedIn && (
                        <div style={styles.heroBtns}>
                            <Link to="/admissions" style={styles.primaryBtn}>🎓 Explore Admissions</Link>
                            <Link to="/scholarships" style={styles.secondaryBtn}>💰 Check Scholarships</Link>
                        </div>
                    )}
                    {isLoggedIn && (
                        <div style={styles.heroBtns}>
                            <Link to="/courses" style={styles.primaryBtn}>📚 Browse Programs</Link>
                            <Link to="/applications" style={styles.secondaryBtn}>📋 My Applications</Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Stats */}
            <div style={styles.statsBar}>
                {stats.map(s => (
                    <div key={s.label} style={styles.stat}>
                        <div style={styles.statValue}>{s.value}</div>
                        <div style={styles.statLabel}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* About */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>About Vignan University</h2>
                <p style={styles.sectionText}>
                    Vignan's University (VFSTR) is a Deemed University located in Vadlamudi, Guntur, Andhra Pradesh.
                    The campus offers state-of-the-art academic blocks, research laboratories, a central library,
                    sports facilities, hostels, and cafeterias. Committed to holistic development, the university
                    follows the CBCS system aligned with the National Education Policy (NEP-2020).
                </p>
            </div>

            {/* Features */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Student Services</h2>
                <div style={styles.grid}>
                    {features.map(f => (
                        <Link to={f.link} key={f.title} style={styles.card}>
                            <div style={styles.cardIcon}>{f.icon}</div>
                            <h3 style={styles.cardTitle}>{f.title}</h3>
                            <p style={styles.cardDesc}>{f.desc}</p>
                            <span style={styles.cardArrow}>→</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Scholarship highlight */}
            <div style={styles.scholarBanner}>
                <div style={styles.scholarContent}>
                    <h2 style={styles.scholarTitle}>💰 Merit Scholarships up to 75% Off</h2>
                    <p style={styles.scholarSub}>Based on V-SAT rank, JEE percentile, EAMCET rank, or Intermediate marks.</p>
                    <Link to="/scholarships" style={styles.scholarBtn}>Check Your Scholarship →</Link>
                </div>
            </div>

            {/* Campus */}
            <div style={{ ...styles.section, background: "#1e3a5f", color: "#fff" }}>
                <h2 style={{ ...styles.sectionTitle, color: "#fff" }}>Campus Facilities</h2>
                <div style={styles.facilitiesGrid}>
                    {["📖 Central Library", "🔬 Research Labs", "🏋️ Sports Complex", "🏥 Medical Centre", "🍽️ Cafeteria", "🏠 Hostel", "🚌 Transport Fleet", "💻 Computer Labs"].map(f => (
                        <div key={f} style={styles.facilityItem}>{f}</div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const styles = {
    hero: { background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #2563eb 100%)", padding: "5rem 2rem", textAlign: "center" },
    heroContent: { maxWidth: "800px", margin: "0 auto" },
    heroBadge: { display: "inline-block", background: "rgba(255,255,255,0.12)", color: "#bfdbfe", padding: "6px 18px", borderRadius: "20px", fontSize: "0.85rem", marginBottom: "1.25rem" },
    heroTitle: { fontSize: "2.8rem", fontWeight: 900, color: "#fff", marginBottom: "1rem", letterSpacing: "-1px" },
    heroSub: { fontSize: "1.05rem", color: "#bfdbfe", marginBottom: "2rem", lineHeight: 1.7, maxWidth: "680px", margin: "0 auto 2rem" },
    heroBtns: { display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" },
    primaryBtn: { background: "#fff", color: "#1e3a5f", padding: "13px 28px", borderRadius: "10px", fontWeight: 700, fontSize: "1rem" },
    secondaryBtn: { background: "transparent", color: "#fff", padding: "13px 28px", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", border: "2px solid rgba(255,255,255,0.5)" },
    statsBar: { display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", padding: "2rem", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
    stat: { textAlign: "center", padding: "0 0.5rem" },
    statValue: { fontSize: "1.8rem", fontWeight: 900, color: "#1e3a5f" },
    statLabel: { fontSize: "0.78rem", color: "#64748b", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.5px" },
    section: { padding: "4rem 2rem", maxWidth: "1200px", margin: "0 auto" },
    sectionTitle: { fontSize: "1.8rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "1.25rem", textAlign: "center" },
    sectionText: { color: "#475569", lineHeight: 1.8, textAlign: "center", maxWidth: "800px", margin: "0 auto" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.25rem", marginTop: "2rem" },
    card: {
        background: "#fff", padding: "2rem", borderRadius: "14px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
        display: "flex", flexDirection: "column", transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer",
        border: "1px solid #f1f5f9", position: "relative"
    },
    cardIcon: { fontSize: "2.2rem", marginBottom: "0.75rem" },
    cardTitle: { fontSize: "1rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "0.5rem" },
    cardDesc: { color: "#64748b", fontSize: "0.88rem", lineHeight: 1.6, flex: 1 },
    cardArrow: { color: "#2563eb", fontWeight: 700, marginTop: "1rem", fontSize: "1.1rem" },
    scholarBanner: { background: "linear-gradient(135deg, #7c3aed, #2563eb)", padding: "3rem 2rem", textAlign: "center" },
    scholarContent: { maxWidth: "600px", margin: "0 auto" },
    scholarTitle: { fontSize: "1.8rem", fontWeight: 800, color: "#fff", marginBottom: "0.75rem" },
    scholarSub: { color: "#ddd6fe", marginBottom: "1.5rem", fontSize: "1rem" },
    scholarBtn: { background: "#fff", color: "#7c3aed", padding: "12px 28px", borderRadius: "10px", fontWeight: 700, fontSize: "1rem" },
    facilitiesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginTop: "2rem", maxWidth: "1200px", margin: "2rem auto 0" },
    facilityItem: { background: "rgba(255,255,255,0.1)", padding: "1.5rem", borderRadius: "12px", textAlign: "center", color: "#fff", fontSize: "0.95rem", fontWeight: 600 },
};