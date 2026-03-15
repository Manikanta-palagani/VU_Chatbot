import { useEffect, useState } from "react";
import api from "../utils/api";

export default function AcademicInfo() {
    const [data, setData] = useState(null);
    const [activePhase, setActivePhase] = useState(0);

    useEffect(() => {
        api.get("/academic").then(r => setData(r.data)).catch(() => { });
    }, []);

    if (!data) return <div style={s.loading}>Loading academic info...</div>;

    return (
        <div>
            <div style={s.hero}>
                <div style={s.heroIn}>
                    <div style={s.badge}>📅 Academic Guide</div>
                    <h1 style={s.heroTitle}>Academic Information</h1>
                    <p style={s.heroSub}>Credit system, academic calendar, module structure, and course registration — everything you need to know.</p>
                    <div style={s.heroStats}>
                        <div style={s.hStat}><span style={s.hNum}>CBCS</span><span>Credit System</span></div>
                        <div style={s.hStat}><span style={s.hNum}>NEP-2020</span><span>Aligned</span></div>
                        <div style={s.hStat}><span style={s.hNum}>8 Sem</span><span>B.Tech</span></div>
                        <div style={s.hStat}><span style={s.hNum}>8 Yrs</span><span>Max Duration</span></div>
                    </div>
                </div>
            </div>

            <div style={s.container}>
                {/* Credit System */}
                <section style={s.section}>
                    <h2 style={s.title}>🎓 Credit System</h2>
                    <p style={s.desc}><strong>{data.creditSystem.name}</strong> — {data.creditSystem.regulation}</p>
                    <p style={s.subDesc}>{data.creditSystem.description}</p>

                    <div style={s.creditDefGrid}>
                        {data.creditSystem.definition.map((d, i) => (
                            <div key={i} style={s.creditDef}>
                                <span style={s.creditType}>{d.type}</span>
                                <span style={s.creditVal}>{d.credits}</span>
                            </div>
                        ))}
                    </div>

                    <h3 style={s.subTitle}>Credit Components</h3>
                    <div style={s.tagWrap}>
                        {data.creditSystem.components.map((c, i) => (
                            <span key={i} style={s.tag}>{c}</span>
                        ))}
                    </div>
                </section>

                {/* Programs */}
                <section style={s.section}>
                    <h2 style={s.title}>📋 Program Credit Requirements</h2>
                    <div style={s.programGrid}>
                        {data.programs.map((p, i) => (
                            <div key={i} style={s.programCard}>
                                <h3 style={s.programName}>{p.name}</h3>
                                <div style={s.creditBadge}>{p.credits}</div>
                                <p style={s.programNote}>{p.note}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Honours/Minor */}
                <section style={s.honSection}>
                    <h2 style={s.titleWhite}>🏅 Honours & Minor Programs</h2>
                    <div style={s.honGrid}>
                        <div style={s.honCard}>
                            <h3 style={s.honTitle}>🎓 B.Tech Honours</h3>
                            <p style={s.honDesc}>{data.honorsMinor.honors}</p>
                        </div>
                        <div style={s.honCard}>
                            <h3 style={s.honTitle}>📘 Minor Specialization</h3>
                            <p style={s.honDesc}>{data.honorsMinor.minor}</p>
                        </div>
                    </div>
                    <div style={s.honNote}>ℹ️ {data.honorsMinor.note}</div>
                </section>

                {/* Academic Calendar */}
                <section style={s.section}>
                    <h2 style={s.title}>📅 Semester Flow</h2>
                    <p style={s.subDesc}>{data.academicCalendar.structure}</p>
                    <div style={s.phaseRow}>
                        {data.academicCalendar.semesterFlow.map((p, i) => (
                            <button key={i} style={activePhase === i ? s.phaseActive : s.phaseBtn} onClick={() => setActivePhase(i)}>
                                {i + 1}
                            </button>
                        ))}
                    </div>
                    <div style={s.phaseDetail}>
                        <h3 style={s.phaseTitle}>{data.academicCalendar.semesterFlow[activePhase].phase}</h3>
                        <p style={s.phaseDesc}>{data.academicCalendar.semesterFlow[activePhase].desc}</p>
                    </div>
                    <h3 style={s.subTitle}>Public Holidays Included</h3>
                    <div style={s.tagWrap}>
                        {data.academicCalendar.holidays.map((h, i) => (
                            <span key={i} style={s.holidayTag}>{h}</span>
                        ))}
                    </div>
                </section>

                {/* Special Semesters */}
                <section style={s.section}>
                    <h2 style={s.title}>📆 Special Semesters</h2>
                    <div style={s.specialGrid}>
                        <div style={s.specialCard}>
                            <h3 style={s.specialTitle}>☀️ {data.specialSemesters.summer.name}</h3>
                            <ul style={s.specialList}>
                                {data.specialSemesters.summer.purpose.map((p, i) => <li key={i} style={s.specialItem}>• {p}</li>)}
                            </ul>
                            <div style={s.maxBadge}>Max: {data.specialSemesters.summer.maxCredits} Credits</div>
                        </div>
                        <div style={s.specialCard}>
                            <h3 style={s.specialTitle}>📌 {data.specialSemesters.spillover.name}</h3>
                            <p style={s.specialDesc}>{data.specialSemesters.spillover.desc}</p>
                            <div style={s.maxBadge}>Limit: {data.specialSemesters.spillover.maxDuration}</div>
                        </div>
                    </div>
                </section>

                {/* Registration Steps */}
                <section style={s.section}>
                    <h2 style={s.title}>📝 Course Registration Steps</h2>
                    <div style={s.stepsGrid}>
                        {data.registrationProcedure.map((r) => (
                            <div key={r.step} style={s.step}>
                                <div style={s.stepNum}>{r.step}</div>
                                <div style={s.stepText}>{r.action}</div>
                            </div>
                        ))}
                    </div>
                    <div style={s.noteBox}>
                        {data.importantNotes.map((n, i) => (
                            <p key={i} style={s.noteItem}>⚠️ {n}</p>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

const s = {
    loading: { textAlign: "center", padding: "6rem", color: "#64748b" },
    hero: { background: "linear-gradient(135deg, #0f172a 0%, #064e3b 50%, #059669 100%)", padding: "5rem 2rem", textAlign: "center" },
    heroIn: { maxWidth: "800px", margin: "0 auto" },
    badge: { display: "inline-block", background: "rgba(255,255,255,0.15)", color: "#a7f3d0", padding: "6px 18px", borderRadius: "20px", fontSize: "0.9rem", marginBottom: "1rem" },
    heroTitle: { fontSize: "3rem", fontWeight: 900, color: "#fff", marginBottom: "1rem" },
    heroSub: { color: "#6ee7b7", fontSize: "1rem", lineHeight: 1.7, marginBottom: "2rem" },
    heroStats: { display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap" },
    hStat: { display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" },
    hNum: { fontSize: "1.6rem", fontWeight: 900, color: "#34d399" },
    container: { maxWidth: "1100px", margin: "0 auto", padding: "2rem" },
    section: { background: "#fff", borderRadius: "16px", padding: "2rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: "1.5rem" },
    title: { fontSize: "1.4rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "1rem" },
    titleWhite: { fontSize: "1.4rem", fontWeight: 800, color: "#fff", marginBottom: "1.5rem" },
    desc: { color: "#1e293b", fontSize: "0.95rem", marginBottom: "0.5rem" },
    subDesc: { color: "#64748b", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "1.25rem" },
    creditDefGrid: { display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.25rem" },
    creditDef: { background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "4px" },
    creditType: { fontSize: "0.8rem", fontWeight: 700, color: "#166534", textTransform: "uppercase" },
    creditVal: { fontSize: "0.95rem", fontWeight: 600, color: "#15803d" },
    subTitle: { fontSize: "1rem", fontWeight: 700, color: "#334155", marginBottom: "0.75rem" },
    tagWrap: { display: "flex", flexWrap: "wrap", gap: "0.5rem" },
    tag: { background: "#f0fdf4", color: "#166534", padding: "5px 14px", borderRadius: "20px", fontSize: "0.83rem", fontWeight: 600, border: "1px solid #bbf7d0" },
    holidayTag: { background: "#fff7ed", color: "#c2410c", padding: "5px 14px", borderRadius: "20px", fontSize: "0.83rem", fontWeight: 600, border: "1px solid #fed7aa" },
    programGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" },
    programCard: { background: "#f8fafc", borderRadius: "12px", padding: "1.5rem", borderTop: "4px solid #059669" },
    programName: { fontSize: "0.95rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "0.75rem" },
    creditBadge: { display: "inline-block", background: "#059669", color: "#fff", padding: "4px 14px", borderRadius: "20px", fontWeight: 800, fontSize: "0.9rem", marginBottom: "0.75rem" },
    programNote: { color: "#64748b", fontSize: "0.83rem", lineHeight: 1.5 },
    honSection: { background: "linear-gradient(135deg, #1e3a5f, #2563eb)", borderRadius: "16px", padding: "2rem", marginBottom: "1.5rem" },
    honGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1rem" },
    honCard: { background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "1.5rem" },
    honTitle: { fontSize: "1rem", fontWeight: 700, color: "#93c5fd", marginBottom: "0.75rem" },
    honDesc: { color: "#bfdbfe", fontSize: "0.9rem", lineHeight: 1.6 },
    honNote: { color: "#93c5fd", fontSize: "0.85rem", background: "rgba(255,255,255,0.08)", borderRadius: "8px", padding: "0.75rem 1rem" },
    phaseRow: { display: "flex", gap: "0.5rem", marginBottom: "1.25rem", flexWrap: "wrap" },
    phaseBtn: { width: "40px", height: "40px", borderRadius: "50%", border: "2px solid #e2e8f0", background: "#f8fafc", color: "#64748b", fontWeight: 700, cursor: "pointer", fontSize: "0.9rem" },
    phaseActive: { width: "40px", height: "40px", borderRadius: "50%", border: "none", background: "#059669", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: "0.9rem" },
    phaseDetail: { background: "#f0fdf4", borderRadius: "12px", padding: "1.5rem", marginBottom: "1.25rem", borderLeft: "4px solid #059669" },
    phaseTitle: { fontSize: "1.05rem", fontWeight: 800, color: "#065f46", marginBottom: "0.5rem" },
    phaseDesc: { color: "#14532d", fontSize: "0.92rem", lineHeight: 1.6 },
    specialGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" },
    specialCard: { background: "#f8fafc", borderRadius: "12px", padding: "1.5rem" },
    specialTitle: { fontSize: "1rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "0.75rem" },
    specialList: { listStyle: "none", paddingLeft: 0, marginBottom: "1rem" },
    specialItem: { color: "#475569", fontSize: "0.88rem", marginBottom: "4px" },
    specialDesc: { color: "#64748b", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: "1rem" },
    maxBadge: { display: "inline-block", background: "#1e3a5f", color: "#fff", padding: "4px 14px", borderRadius: "20px", fontSize: "0.83rem", fontWeight: 700 },
    stepsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "0.75rem", marginBottom: "1.25rem" },
    step: { display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1rem", background: "#f8fafc", borderRadius: "10px" },
    stepNum: { width: "30px", height: "30px", borderRadius: "50%", background: "#059669", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "0.85rem", flexShrink: 0 },
    stepText: { color: "#475569", fontSize: "0.88rem", lineHeight: 1.5, paddingTop: "4px" },
    noteBox: { background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "12px", padding: "1rem 1.25rem" },
    noteItem: { color: "#92400e", fontSize: "0.88rem", marginBottom: "6px", lineHeight: 1.5 },
};
