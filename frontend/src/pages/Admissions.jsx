import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Admissions() {
    const [data, setData] = useState(null);
    const [activeTab, setActiveTab] = useState("online");

    useEffect(() => {
        api.get("/admissions").then(r => setData(r.data)).catch(() => { });
    }, []);

    if (!data) return <div style={styles.loading}><div style={styles.spinner}></div><p>Loading admissions info...</p></div>;

    return (
        <div>
            {/* Hero */}
            <div style={styles.hero}>
                <div style={styles.heroContent}>
                    <div style={styles.badge}>🎓 Admissions Open</div>
                    <h1 style={styles.heroTitle}>Join Vignan University</h1>
                    <p style={styles.heroSub}>{data.overview}</p>
                    <div style={styles.heroStats}>
                        <div style={styles.heroStat}><span style={styles.heroStatNum}>40+</span><span>Programs</span></div>
                        <div style={styles.heroStat}><span style={styles.heroStatNum}>60%</span><span>Min. Marks</span></div>
                        <div style={styles.heroStat}><span style={styles.heroStatNum}>₹1,200</span><span>App Fee</span></div>
                    </div>
                </div>
            </div>

            <div style={styles.container}>
                {/* Eligibility */}
                <section style={styles.section}>
                    <h2 style={styles.sectionTitle}>📋 Eligibility Criteria</h2>
                    <div style={styles.eligGrid}>
                        {data.eligibility.map((e, i) => (
                            <div key={i} style={styles.eligCard}>
                                <span style={styles.checkIcon}>✅</span>
                                <span style={styles.eligText}>{e}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Entrance Exams */}
                <section style={styles.section}>
                    <h2 style={styles.sectionTitle}>📝 Accepted Entrance Examinations</h2>
                    <div style={styles.examGrid}>
                        {data.entranceExams.map((exam, i) => (
                            <div key={i} style={{ ...styles.examCard, border: exam.priority === "Primary" ? "2px solid #2563eb" : "1px solid #e2e8f0" }}>
                                <div style={styles.examBadge}>{exam.name}</div>
                                {exam.priority === "Primary" && <span style={styles.primaryTag}>⭐ Primary</span>}
                                <p style={styles.examFull}>{exam.fullName}</p>
                                {exam.note && <p style={styles.examNote}>{exam.note}</p>}
                            </div>
                        ))}
                    </div>
                </section>

                {/* V-SAT Streams */}
                <section style={styles.section}>
                    <h2 style={styles.sectionTitle}>🔬 V-SAT Streams</h2>
                    <div style={styles.streamGrid}>
                        <div style={styles.streamCard}>
                            <h3 style={styles.streamTitle}>⚗️ MPC Stream</h3>
                            <div style={styles.subjectList}>
                                {data.vsatStreams.mpc.subjects.map((s, i) => (
                                    <span key={i} style={styles.subjectTag}>{s}</span>
                                ))}
                            </div>
                            <h4 style={styles.eligibleLabel}>Eligible Programs:</h4>
                            <ul style={styles.eligibleList}>
                                {data.vsatStreams.mpc.eligible.map((p, i) => <li key={i} style={styles.eligibleItem}>• {p}</li>)}
                            </ul>
                        </div>
                        <div style={styles.streamCard}>
                            <h3 style={styles.streamTitle}>🧬 BiPC Stream</h3>
                            <div style={styles.subjectList}>
                                {data.vsatStreams.bipc.subjects.map((s, i) => (
                                    <span key={i} style={styles.subjectTag}>{s}</span>
                                ))}
                            </div>
                            <h4 style={styles.eligibleLabel}>Eligible Programs:</h4>
                            <ul style={styles.eligibleList}>
                                {data.vsatStreams.bipc.eligible.map((p, i) => <li key={i} style={styles.eligibleItem}>• {p}</li>)}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Application Procedure */}
                <section style={styles.section}>
                    <h2 style={styles.sectionTitle}>📬 How to Apply</h2>
                    <div style={styles.tabs}>
                        <button style={activeTab === "online" ? styles.tabActive : styles.tab} onClick={() => setActiveTab("online")}>🌐 Online</button>
                        <button style={activeTab === "offline" ? styles.tabActive : styles.tab} onClick={() => setActiveTab("offline")}>📮 Offline (DD)</button>
                    </div>
                    <div style={styles.stepsContainer}>
                        {(activeTab === "online" ? data.procedure.online : data.procedure.offline).map((step, i) => (
                            <div key={i} style={styles.step}>
                                <div style={styles.stepNum}>{i + 1}</div>
                                <div style={styles.stepText}>{step}</div>
                            </div>
                        ))}
                    </div>
                    {activeTab === "offline" && (
                        <div style={styles.ddNote}>
                            💳 Application Fee: <strong>{data.applicationFee}</strong> via Demand Draft in favour of <strong>"VFSTR Application Account"</strong>, payable at Guntur
                        </div>
                    )}
                </section>

                {/* Admission Categories */}
                <section style={styles.section}>
                    <h2 style={styles.sectionTitle}>🏷️ Admission Categories</h2>
                    <div style={styles.catGrid}>
                        <div style={{ ...styles.catCard, borderTop: "4px solid #22c55e" }}>
                            <h3 style={styles.catTitle}>Category A</h3>
                            <p style={styles.catDesc}>{data.applicationCategories.catA}</p>
                            <div style={styles.catTag}>Lower Tuition Fee</div>
                        </div>
                        <div style={{ ...styles.catCard, borderTop: "4px solid #f59e0b" }}>
                            <h3 style={styles.catTitle}>Category B</h3>
                            <p style={styles.catDesc}>{data.applicationCategories.catB}</p>
                            <div style={{ ...styles.catTag, background: "#fef9c3", color: "#854d0e" }}>Standard Tuition Fee</div>
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section style={styles.contactSection}>
                    <h2 style={styles.sectionTitle}>📞 Contact Admissions Office</h2>
                    <div style={styles.contactGrid}>
                        <div style={styles.contactCard}>
                            <div style={styles.contactIcon}>📍</div>
                            <p style={styles.contactLabel}>Address</p>
                            <p style={styles.contactValue}>{data.contact.address}</p>
                        </div>
                        <div style={styles.contactCard}>
                            <div style={styles.contactIcon}>📱</div>
                            <p style={styles.contactLabel}>Phone Numbers</p>
                            {data.contact.phones.map((p, i) => <p key={i} style={styles.contactPhone}>{p}</p>)}
                        </div>
                        <div style={styles.contactCard}>
                            <div style={styles.contactIcon}>📞</div>
                            <p style={styles.contactLabel}>Toll Free</p>
                            <p style={styles.tollFree}>{data.contact.tollFree}</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

const styles = {
    loading: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "6rem", color: "#64748b", gap: "1rem" },
    spinner: { width: "48px", height: "48px", border: "4px solid #e2e8f0", borderTopColor: "#1e3a5f", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
    hero: { background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #2563eb 100%)", padding: "5rem 2rem", textAlign: "center" },
    heroContent: { maxWidth: "800px", margin: "0 auto" },
    badge: { display: "inline-block", background: "rgba(255,255,255,0.15)", color: "#bfdbfe", padding: "6px 18px", borderRadius: "20px", fontSize: "0.9rem", marginBottom: "1rem", backdropFilter: "blur(8px)" },
    heroTitle: { fontSize: "3rem", fontWeight: 900, color: "#fff", marginBottom: "1rem", letterSpacing: "-1px" },
    heroSub: { color: "#93c5fd", fontSize: "1rem", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: "680px", margin: "0 auto 2.5rem" },
    heroStats: { display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap" },
    heroStat: { display: "flex", flexDirection: "column", color: "#fff", alignItems: "center" },
    heroStatNum: { fontSize: "2rem", fontWeight: 800, color: "#60a5fa" },
    container: { maxWidth: "1100px", margin: "0 auto", padding: "2rem" },
    section: { marginBottom: "2.5rem", background: "#fff", borderRadius: "16px", padding: "2rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
    sectionTitle: { fontSize: "1.4rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "1.5rem" },
    eligGrid: { display: "flex", flexDirection: "column", gap: "0.75rem" },
    eligCard: { display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "0.75rem 1rem", background: "#f0fdf4", borderRadius: "10px", border: "1px solid #bbf7d0" },
    checkIcon: { fontSize: "1.1rem", flexShrink: 0 },
    eligText: { color: "#166534", fontSize: "0.95rem", lineHeight: 1.5 },
    examGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" },
    examCard: { background: "#fff", borderRadius: "12px", padding: "1.25rem", boxShadow: "0 2px 6px rgba(0,0,0,0.05)", position: "relative" },
    examBadge: { fontSize: "1.1rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "0.5rem" },
    primaryTag: { position: "absolute", top: "10px", right: "10px", background: "#dbeafe", color: "#1e40af", fontSize: "0.7rem", padding: "2px 8px", borderRadius: "10px", fontWeight: 600 },
    examFull: { color: "#64748b", fontSize: "0.82rem", marginBottom: "0.4rem" },
    examNote: { color: "#94a3b8", fontSize: "0.78rem", fontStyle: "italic" },
    streamGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" },
    streamCard: { background: "#f8fafc", borderRadius: "12px", padding: "1.5rem" },
    streamTitle: { fontSize: "1.1rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "1rem" },
    subjectList: { display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" },
    subjectTag: { background: "#dbeafe", color: "#1e40af", padding: "4px 12px", borderRadius: "20px", fontSize: "0.82rem", fontWeight: 600 },
    eligibleLabel: { color: "#475569", fontSize: "0.88rem", fontWeight: 700, marginBottom: "0.5rem" },
    eligibleList: { listStyle: "none", paddingLeft: 0 },
    eligibleItem: { color: "#64748b", fontSize: "0.85rem", marginBottom: "4px" },
    tabs: { display: "flex", gap: "0.5rem", marginBottom: "1.5rem" },
    tab: { padding: "8px 20px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", color: "#64748b", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem" },
    tabActive: { padding: "8px 20px", borderRadius: "8px", border: "none", background: "#1e3a5f", color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem" },
    stepsContainer: { display: "flex", flexDirection: "column", gap: "1rem" },
    step: { display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1rem", background: "#f8fafc", borderRadius: "10px" },
    stepNum: { width: "32px", height: "32px", borderRadius: "50%", background: "#1e3a5f", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "0.9rem", flexShrink: 0 },
    stepText: { color: "#475569", fontSize: "0.93rem", lineHeight: 1.5, paddingTop: "4px" },
    ddNote: { marginTop: "1.25rem", background: "#fef9c3", border: "1px solid #fde047", borderRadius: "10px", padding: "1rem", color: "#854d0e", fontSize: "0.9rem" },
    catGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" },
    catCard: { background: "#f8fafc", borderRadius: "12px", padding: "1.5rem" },
    catTitle: { fontSize: "1.1rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "0.75rem" },
    catDesc: { color: "#64748b", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "1rem" },
    catTag: { display: "inline-block", background: "#dcfce7", color: "#166534", padding: "4px 12px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: 600 },
    contactSection: { background: "linear-gradient(135deg, #1e3a5f, #2563eb)", borderRadius: "16px", padding: "2rem", marginBottom: "2rem" },
    contactGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" },
    contactCard: { background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "1.5rem", backdropFilter: "blur(8px)" },
    contactIcon: { fontSize: "2rem", marginBottom: "0.5rem" },
    contactLabel: { color: "#93c5fd", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" },
    contactValue: { color: "#fff", fontSize: "0.88rem", lineHeight: 1.6 },
    contactPhone: { color: "#fff", fontSize: "0.95rem", fontWeight: 600 },
    tollFree: { color: "#60a5fa", fontSize: "1.2rem", fontWeight: 800 },
};
