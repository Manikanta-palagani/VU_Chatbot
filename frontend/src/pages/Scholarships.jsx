import { useEffect, useState } from "react";
import api from "../utils/api";

const EXAM_TYPES = [
    { value: "vsat", label: "V-SAT Rank", placeholder: "Enter rank (e.g. 150)", unit: "Rank" },
    { value: "jee", label: "JEE Main Percentile", placeholder: "Enter percentile (e.g. 92.5)", unit: "Percentile" },
    { value: "eamcet_mpc", label: "EAMCET Rank (MPC)", placeholder: "Enter rank (e.g. 15000)", unit: "Rank" },
    { value: "eamcet_bipc", label: "EAMCET Rank (BiPC)", placeholder: "Enter rank (e.g. 8000)", unit: "Rank" },
    { value: "cbse", label: "CBSE Intermediate Marks", placeholder: "Enter marks out of 500 (e.g. 440)", unit: "Marks" },
    { value: "apts_inter", label: "AP/TS Intermediate Marks", placeholder: "Enter marks out of 1000 (e.g. 955)", unit: "Marks" },
];

const tierColors = { 75: { bg: "#fef9c3", border: "#f59e0b", text: "#92400e", label: "Gold Scholarship 🥇" }, 50: { bg: "#f1f5f9", border: "#94a3b8", text: "#1e293b", label: "Silver Scholarship 🥈" }, 25: { bg: "#fef3e2", border: "#b45309", text: "#92400e", label: "Bronze Scholarship 🥉" }, 10: { bg: "#eff6ff", border: "#3b82f6", text: "#1e3a5f", label: "Merit Scholarship 🎖️" } };

export default function Scholarships() {
    const [data, setData] = useState(null);
    const [examType, setExamType] = useState("vsat");
    const [score, setScore] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get("/scholarships").then(r => setData(r.data)).catch(() => { });
    }, []);

    const calculate = async () => {
        if (!score.trim()) return;
        setLoading(true);
        setResult(null);
        try {
            const { data: res } = await api.post("/scholarships/calculate", { examType, score: parseFloat(score) });
            setResult(res);
        } catch {
            setResult({ scholarship: 0, message: "Could not calculate. Please try again." });
        }
        setLoading(false);
    };

    const selectedExam = EXAM_TYPES.find(e => e.value === examType);

    if (!data) return <div style={styles.loading}><div style={styles.spinner}></div><p>Loading scholarship data...</p></div>;

    return (
        <div>
            {/* Hero */}
            <div style={styles.hero}>
                <div style={styles.heroContent}>
                    <div style={styles.badge}>💰 Merit Scholarships</div>
                    <h1 style={styles.heroTitle}>Scholarship Opportunities</h1>
                    <p style={styles.heroSub}>{data.overview}</p>
                    <div style={styles.tierBadges}>
                        {data.tiers.map(t => (
                            <div key={t.percent} style={{ ...styles.tierBadge, background: `${t.color}22`, border: `1px solid ${t.color}`, color: t.color }}>
                                {t.percent}% Off
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={styles.container}>
                {/* Calculator */}
                <section style={styles.calculatorCard}>
                    <h2 style={styles.calcTitle}>🧮 Scholarship Calculator</h2>
                    <p style={styles.calcSub}>Enter your exam details to instantly know your scholarship eligibility</p>
                    <div style={styles.calcForm}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Select Exam Type</label>
                            <select style={styles.select} value={examType} onChange={e => { setExamType(e.target.value); setScore(""); setResult(null); }}>
                                {EXAM_TYPES.map(e => <option key={e.value} value={e.value}>{e.label}</option>)}
                            </select>
                        </div>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>{selectedExam?.unit}</label>
                            <input
                                style={styles.input}
                                type="number"
                                placeholder={selectedExam?.placeholder}
                                value={score}
                                onChange={e => { setScore(e.target.value); setResult(null); }}
                                onKeyDown={e => e.key === "Enter" && calculate()}
                            />
                        </div>
                        <button style={styles.calcBtn} onClick={calculate} disabled={loading}>
                            {loading ? "Calculating..." : "Check Scholarship ✨"}
                        </button>
                    </div>
                    {result && (
                        <div style={{
                            ...styles.resultBox,
                            ...(result.scholarship > 0
                                ? { background: tierColors[result.scholarship]?.bg, border: `2px solid ${tierColors[result.scholarship]?.border}`, color: tierColors[result.scholarship]?.text }
                                : { background: "#fef2f2", border: "2px solid #fca5a5", color: "#7f1d1d" })
                        }}>
                            {result.scholarship > 0 && <div style={styles.tierLabel}>{tierColors[result.scholarship]?.label}</div>}
                            <div style={styles.resultText}>{result.message}</div>
                            {result.scholarship > 0 && <div style={styles.savingsText}>You save {result.scholarship}% on annual tuition fees!</div>}
                        </div>
                    )}
                </section>

                {/* Scholarship Tables */}
                <div style={styles.grid}>
                    {/* V-SAT */}
                    <ScholarshipTable title="🎯 V-SAT Rank" desc={data.vsat.description} criteria={data.vsat.criteria} />
                    {/* JEE */}
                    <ScholarshipTable title="📐 JEE Main Percentile" desc={data.jeeMain.description} criteria={data.jeeMain.criteria} />
                </div>

                {/* EAMCET */}
                <section style={styles.section}>
                    <h3 style={styles.tableTitle}>🔬 {data.eamcet.name}</h3>
                    <div style={styles.eamcetGrid}>
                        <ScholarshipTableInner label={data.eamcet.mpc.label} criteria={data.eamcet.mpc.criteria} />
                        <ScholarshipTableInner label={data.eamcet.bipc.label} criteria={data.eamcet.bipc.criteria} />
                    </div>
                </section>

                {/* Intermediate Merit */}
                <section style={styles.section}>
                    <h3 style={styles.tableTitle}>🏫 {data.intermediate.name}</h3>
                    <div style={styles.eamcetGrid}>
                        <ScholarshipTableInner label={data.intermediate.cbse.label} criteria={data.intermediate.cbse.criteria} />
                        <ScholarshipTableInner label={data.intermediate.apTs.label} criteria={data.intermediate.apTs.criteria} />
                    </div>
                </section>

                <div style={styles.noteBox}>
                    ℹ️ {data.note}
                </div>
            </div>
        </div>
    );
}

function ScholarshipTable({ title, desc, criteria }) {
    return (
        <section style={styles.section}>
            <h3 style={styles.tableTitle}>{title}</h3>
            <p style={styles.tableDesc}>{desc}</p>
            <div style={styles.criteriaList}>
                {criteria.map((c, i) => {
                    const tier = tierColors[c.scholarship] || {};
                    return (
                        <div key={i} style={{ ...styles.criteriaRow, background: tier.bg, borderLeft: `4px solid ${tier.border}` }}>
                            <span style={{ ...styles.rangeText, color: tier.text }}>{c.range}</span>
                            <span style={{ ...styles.pctBadge, background: tier.border, color: "#fff" }}>{c.scholarship}%</span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

function ScholarshipTableInner({ label, criteria }) {
    return (
        <div>
            <h4 style={styles.innerLabel}>{label}</h4>
            <div style={styles.criteriaList}>
                {criteria.map((c, i) => {
                    const tier = tierColors[c.scholarship] || {};
                    return (
                        <div key={i} style={{ ...styles.criteriaRow, background: tier.bg, borderLeft: `4px solid ${tier.border}` }}>
                            <span style={{ ...styles.rangeText, color: tier.text }}>{c.range}</span>
                            <span style={{ ...styles.pctBadge, background: tier.border, color: "#fff" }}>{c.scholarship}%</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

const styles = {
    loading: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "6rem", color: "#64748b", gap: "1rem" },
    spinner: { width: "48px", height: "48px", border: "4px solid #e2e8f0", borderTopColor: "#1e3a5f", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
    hero: { background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #7c3aed 100%)", padding: "5rem 2rem", textAlign: "center" },
    heroContent: { maxWidth: "700px", margin: "0 auto" },
    badge: { display: "inline-block", background: "rgba(255,255,255,0.15)", color: "#c4b5fd", padding: "6px 18px", borderRadius: "20px", fontSize: "0.9rem", marginBottom: "1rem" },
    heroTitle: { fontSize: "3rem", fontWeight: 900, color: "#fff", marginBottom: "1rem" },
    heroSub: { color: "#c4b5fd", fontSize: "1rem", lineHeight: 1.7, marginBottom: "2rem" },
    tierBadges: { display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" },
    tierBadge: { padding: "8px 20px", borderRadius: "20px", fontWeight: 800, fontSize: "1rem" },
    container: { maxWidth: "1100px", margin: "0 auto", padding: "2rem" },
    calculatorCard: { background: "linear-gradient(135deg, #fff 60%, #eff6ff)", borderRadius: "20px", padding: "2.5rem", boxShadow: "0 8px 32px rgba(37,99,235,0.12)", marginBottom: "2rem", border: "1px solid #bfdbfe" },
    calcTitle: { fontSize: "1.6rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "0.5rem" },
    calcSub: { color: "#64748b", fontSize: "0.95rem", marginBottom: "1.5rem" },
    calcForm: { display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" },
    formGroup: { display: "flex", flexDirection: "column", gap: "6px", flex: "1 1 200px" },
    label: { fontSize: "0.83rem", fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.5px" },
    select: { padding: "12px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "0.92rem", background: "#fff", color: "#1e293b", outline: "none" },
    input: { padding: "12px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "0.92rem", outline: "none" },
    calcBtn: { padding: "12px 28px", background: "linear-gradient(135deg, #1e3a5f, #2563eb)", color: "#fff", border: "none", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", whiteSpace: "nowrap" },
    resultBox: { marginTop: "1.5rem", padding: "1.5rem", borderRadius: "14px", textAlign: "center" },
    tierLabel: { fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.5rem" },
    resultText: { fontSize: "1rem", fontWeight: 600 },
    savingsText: { fontSize: "0.88rem", marginTop: "0.5rem", opacity: 0.8 },
    grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" },
    section: { background: "#fff", borderRadius: "16px", padding: "1.75rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: "1.5rem" },
    tableTitle: { fontSize: "1.1rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "0.5rem" },
    tableDesc: { color: "#64748b", fontSize: "0.88rem", marginBottom: "1rem" },
    eamcetGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" },
    innerLabel: { fontSize: "0.95rem", fontWeight: 700, color: "#334155", marginBottom: "0.75rem" },
    criteriaList: { display: "flex", flexDirection: "column", gap: "0.5rem" },
    criteriaRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 1rem", borderRadius: "8px" },
    rangeText: { fontSize: "0.88rem", fontWeight: 600 },
    pctBadge: { padding: "4px 12px", borderRadius: "20px", fontWeight: 800, fontSize: "0.85rem" },
    noteBox: { background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "12px", padding: "1rem 1.5rem", color: "#1e40af", fontSize: "0.9rem" },
};
