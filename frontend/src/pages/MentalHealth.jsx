import { useEffect, useState } from "react";
import api from "../utils/api";

// ── Sub-page content ──────────────────────────────────────────────────────────
const SUB_PAGES = {
    stress: {
        title: "😤 Stress Management",
        color: "#f97316",
        bg: "linear-gradient(135deg, #fff7ed, #ffedd5)",
        border: "#fed7aa",
        content: [
            { heading: "What is Academic Stress?", body: "Academic stress arises from overwhelming workloads, deadlines, exams, and performance expectations. It's normal, but unmanaged stress can affect health and performance." },
            { heading: "Signs You're Stressed", body: "Difficulty sleeping, irritability, inability to concentrate, headaches, constant worry, and withdrawal from social life are common signs." },
            { heading: "Coping Strategies", body: "Break tasks into smaller chunks. Use the Pomodoro technique (25 min work, 5 min break). Practice deep breathing — inhale 4s, hold 4s, exhale 6s. Stay hydrated and eat regularly." },
            { heading: "Vignan Support", body: "Report stress to your faculty advisor or visit the Student Welfare Block. The wellness team offers 1-on-1 stress management coaching sessions." },
        ],
        tips: ["Create a daily schedule and stick to it", "Take short walks between study sessions", "Limit social media to 30 min/day", "Talk to a friend or mentor when overwhelmed", "Attend the weekly mindfulness sessions on campus"],
    },
    anxiety: {
        title: "💭 Anxiety & Worry",
        color: "#8b5cf6",
        bg: "linear-gradient(135deg, #f5f3ff, #ede9fe)",
        border: "#ddd6fe",
        content: [
            { heading: "Understanding Anxiety", body: "Anxiety is a feeling of unease, worry, or fear. Mild anxiety before exams is normal, but persistent anxiety needs attention." },
            { heading: "Common Triggers", body: "Fear of failure, social pressure, career uncertainty, and relationship stress are common in college students." },
            { heading: "Grounding Techniques", body: "Try the 5-4-3-2-1 technique: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. This anchors you to the present." },
            { heading: "When to Seek Help", body: "If anxiety prevents daily activities, causes panic attacks, or lasts more than 2 weeks, please visit our counselling centre immediately." },
        ],
        tips: ["Practice diaphragmatic breathing daily", "Journaling helps process anxious thoughts", "Reduce caffeine intake", "Progressive muscle relaxation before bed", "Challenge negative thoughts with evidence"],
    },
    depression: {
        title: "💙 Depression Awareness",
        color: "#2563eb",
        bg: "linear-gradient(135deg, #eff6ff, #dbeafe)",
        border: "#bfdbfe",
        content: [
            { heading: "What is Depression?", body: "Depression is more than just feeling sad. It's a persistent feeling of emptiness, hopelessness, or loss of interest that affects daily life." },
            { heading: "Recognising the Signs", body: "Loss of energy, changes in appetite, difficulty focusing, feeling worthless, withdrawing from friends, and losing interest in hobbies." },
            { heading: "You Are Not Alone", body: "1 in 5 students experience depression during their college years. It is a medical condition, not a weakness. Treatment works." },
            { heading: "Getting Help at Vignan", body: "Schedule a confidential session with our campus counsellors. All sessions are private and judgment-free. Call iCall at 9152987821 anytime." },
        ],
        tips: ["Maintain a regular sleep schedule", "Eat balanced meals — skipping meals worsens mood", "Stay connected — reach out to one friend today", "Exercise releases natural mood-boosting endorphins", "Avoid alcohol and recreational substances"],
    },
    resources: {
        title: "📚 Self-Help Resources",
        color: "#059669",
        bg: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
        border: "#a7f3d0",
        content: [
            { heading: "Apps for Mental Wellness", body: "Headspace (meditation), Calm (sleep & anxiety), Wysa (AI therapy chatbot), Sanvello (mood tracking), and InnerHour (CBT tools) — all free for students." },
            { heading: "Books to Read", body: "\"Feeling Good\" by David D. Burns, \"The Anxiety and Worry Workbook\", \"Why Has Nobody Told Me This Before?\" by Dr Julie Smith." },
            { heading: "Online Resources", body: "iCall (icallhelpline.org), Vandrevala Foundation (vandrevalafoundation.com), The Live Love Laugh Foundation for depression resources." },
            { heading: "Campus Library", body: "Vignan's library has a dedicated wellness section with books on psychology, mindfulness, and emotional wellbeing. Ask the librarian for the Mental Health shelf." },
        ],
        tips: ["Set aside 10 minutes daily for mindfulness", "Follow credible mental health accounts on Instagram", "Join Vignan's peer support student group", "Download one wellness app this week", "Watch TED Talks on resilience and mental health"],
    },
};

export default function MentalHealth() {
    const [data, setData] = useState(null);
    const [subPage, setSubPage] = useState(null); // null = main page

    useEffect(() => {
        api.get("/mental-health").then(r => setData(r.data)).catch(() => { });
    }, []);

    if (!data) return <div style={s.loading}>Loading mental health resources...</div>;

    // ── Sub-page view ────────────────────────────────────────────────────────
    if (subPage) {
        const sp = SUB_PAGES[subPage];
        return (
            <div>
                <div style={{ ...s.subHero, background: sp.bg, borderBottom: `2px solid ${sp.border}` }}>
                    <button onClick={() => setSubPage(null)} style={s.backBtn}>← Back to Mental Health</button>
                    <h1 style={{ ...s.subHeroTitle, color: sp.color }}>{sp.title}</h1>
                    <p style={s.subHeroSub}>Evidence-based guidance for Vignan University students</p>
                </div>
                <div style={s.container}>
                    <div style={s.subGrid}>
                        {sp.content.map((c, i) => (
                            <div key={i} style={{ ...s.subCard, borderLeft: `4px solid ${sp.color}` }}>
                                <h3 style={{ ...s.subCardTitle, color: sp.color }}>{c.heading}</h3>
                                <p style={s.subCardBody}>{c.body}</p>
                            </div>
                        ))}
                    </div>

                    <div style={{ ...s.tipsBox, background: sp.bg, border: `1px solid ${sp.border}` }}>
                        <h3 style={{ ...s.tipsTitle, color: sp.color }}>✅ Quick Tips</h3>
                        <ul style={s.tipsList}>
                            {sp.tips.map((t, i) => (
                                <li key={i} style={s.tipItem}>
                                    <span style={{ ...s.tipDot, background: sp.color }} />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div style={s.crisisBox}>
                        <span>🆘 Need immediate help?</span>
                        <strong style={{ color: "#fbbf24", marginLeft: 8 }}>iCall: 9152987821</strong>
                        <span style={{ marginLeft: 8, color: "#fca5a5" }}>— Free, confidential, 24/7</span>
                    </div>
                </div>
            </div>
        );
    }

    // ── Main mental health page ──────────────────────────────────────────────
    return (
        <div>
            <div style={s.hero}>
                <div style={s.heroIn}>
                    <div style={s.badge}>🧠 Student Wellness</div>
                    <h1 style={s.heroTitle}>You Are Not Alone</h1>
                    <p style={s.heroSub}>{data.overview}</p>
                    <div style={s.heroCrisis}>
                        🆘 Need immediate help? Call <strong style={{ color: "#fbbf24" }}>9152987821</strong> (iCall) — 24/7
                    </div>
                </div>
            </div>

            <div style={s.container}>
                {/* ── Sub-topic buttons ── */}
                <section style={s.section}>
                    <h2 style={s.title}>🔍 Explore Mental Health Topics</h2>
                    <p style={{ color: "#64748b", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
                        Click on any topic below to learn more, read tips, and find support resources.
                    </p>
                    <div style={s.topicGrid}>
                        {[
                            { key: "stress", icon: "😤", label: "Stress Management", desc: "Techniques to handle academic & life stress", color: "#f97316", bg: "#fff7ed" },
                            { key: "anxiety", icon: "💭", label: "Anxiety & Worry", desc: "Understanding and managing anxiety", color: "#8b5cf6", bg: "#f5f3ff" },
                            { key: "depression", icon: "💙", label: "Depression Awareness", desc: "Signs, support, and recovery", color: "#2563eb", bg: "#eff6ff" },
                            { key: "resources", icon: "📚", label: "Self-Help Resources", desc: "Apps, books, and online tools", color: "#059669", bg: "#f0fdf4" },
                        ].map(topic => (
                            <button key={topic.key} onClick={() => setSubPage(topic.key)} style={{ ...s.topicCard, background: topic.bg, borderColor: topic.color }}>
                                <div style={s.topicIcon}>{topic.icon}</div>
                                <div style={{ ...s.topicLabel, color: topic.color }}>{topic.label}</div>
                                <div style={s.topicDesc}>{topic.desc}</div>
                                <div style={{ ...s.topicArrow, color: topic.color }}>Explore →</div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Access Counselling */}
                <section style={s.section}>
                    <h2 style={s.title}>🤝 How to Access Counselling</h2>
                    <div style={s.channelGrid}>
                        {data.counsellingChannels.map((c, i) => (
                            <div key={i} style={s.channelCard}>
                                <div style={s.bigIcon}>{c.icon}</div>
                                <h3 style={s.channelMethod}>{c.method}</h3>
                                <p style={s.small}>{c.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Process */}
                <section style={s.section}>
                    <h2 style={s.title}>📋 Counselling Process</h2>
                    <div style={s.processGrid}>
                        {data.counsellingProcess.map((p) => (
                            <div key={p.step} style={s.processCard}>
                                <div style={s.processNum}>0{p.step}</div>
                                <h3 style={s.processTitle}>{p.title}</h3>
                                <p style={s.small}>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Wellness Activities */}
                <section style={s.section}>
                    <h2 style={s.title}>🌟 Campus Wellness Activities</h2>
                    <div style={s.actGrid}>
                        {data.wellnessActivities.map((a, i) => (
                            <div key={i} style={s.actCard}>
                                <div style={s.bigIcon}>{a.icon}</div>
                                <h3 style={s.actName}>{a.name}</h3>
                                <p style={s.small}>{a.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Crisis */}
                <section style={s.crisis}>
                    <h2 style={s.crisisTitle}>🆘 Crisis Helplines</h2>
                    <p style={s.crisisSub}>All helplines are free and confidential. Reach out immediately if needed.</p>
                    <div style={s.crisisGrid}>
                        {data.crisisSupport.map((c, i) => (
                            <div key={i} style={s.crisisCard}>
                                <div style={s.crisisType}>{c.type}</div>
                                <h3 style={s.crisisName}>{c.name}</h3>
                                <div style={s.crisisNum}>{c.number}</div>
                                <div style={s.small2}>⏰ {c.available}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Campus Facilities */}
                <section style={s.section}>
                    <h2 style={s.title}>🏥 Campus Health Facilities</h2>
                    <div style={s.actGrid}>
                        {data.campusFacilities.map((f, i) => (
                            <div key={i} style={s.actCard}>
                                <div style={s.bigIcon}>{f.icon}</div>
                                <h3 style={s.actName}>{f.name}</h3>
                                <p style={s.small}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

const s = {
    loading: { textAlign: "center", padding: "6rem", color: "#64748b" },
    hero: { background: "linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #7c3aed 100%)", padding: "5rem 2rem", textAlign: "center" },
    heroIn: { maxWidth: "750px", margin: "0 auto" },
    badge: { display: "inline-block", background: "rgba(255,255,255,0.15)", color: "#ddd6fe", padding: "6px 18px", borderRadius: "20px", fontSize: "0.9rem", marginBottom: "1rem" },
    heroTitle: { fontSize: "3rem", fontWeight: 900, color: "#fff", marginBottom: "1rem" },
    heroSub: { color: "#c4b5fd", fontSize: "1rem", lineHeight: 1.7, marginBottom: "1.5rem" },
    heroCrisis: { background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", padding: "1rem 1.5rem", color: "#ede9fe", fontSize: "0.95rem", display: "inline-block" },
    container: { maxWidth: "1100px", margin: "0 auto", padding: "2rem" },
    section: { background: "#fff", borderRadius: "16px", padding: "2rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: "1.5rem" },
    title: { fontSize: "1.4rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "1.5rem" },
    // Topic cards
    topicGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" },
    topicCard: { border: "2px solid", borderRadius: "16px", padding: "1.5rem", cursor: "pointer", textAlign: "left", transition: "transform 0.2s, box-shadow 0.2s", display: "flex", flexDirection: "column", gap: "0.4rem", outline: "none" },
    topicIcon: { fontSize: "2rem", marginBottom: "4px" },
    topicLabel: { fontSize: "1rem", fontWeight: 800 },
    topicDesc: { fontSize: "0.82rem", color: "#64748b", lineHeight: 1.5 },
    topicArrow: { fontSize: "0.85rem", fontWeight: 700, marginTop: "0.5rem" },
    // Sub-page
    subHero: { padding: "3rem 2rem", textAlign: "center" },
    backBtn: { background: "none", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "6px 16px", cursor: "pointer", color: "#475569", fontSize: "0.88rem", marginBottom: "1.5rem" },
    subHeroTitle: { fontSize: "2.25rem", fontWeight: 900, marginBottom: "0.5rem" },
    subHeroSub: { color: "#64748b", fontSize: "0.95rem" },
    subGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginBottom: "1.5rem" },
    subCard: { background: "#fff", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
    subCardTitle: { fontSize: "1rem", fontWeight: 800, marginBottom: "0.6rem" },
    subCardBody: { fontSize: "0.88rem", color: "#475569", lineHeight: 1.7 },
    tipsBox: { borderRadius: "14px", padding: "1.5rem", marginBottom: "1.5rem" },
    tipsTitle: { fontSize: "1.1rem", fontWeight: 800, marginBottom: "1rem" },
    tipsList: { listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" },
    tipItem: { display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.9rem", color: "#374151" },
    tipDot: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
    crisisBox: { background: "linear-gradient(135deg, #7f1d1d, #dc2626)", borderRadius: "12px", padding: "1.25rem 1.5rem", color: "#fff", fontSize: "0.95rem" },
    // Existing styles
    channelGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" },
    channelCard: { background: "#f5f3ff", borderRadius: "12px", padding: "1.5rem", textAlign: "center", border: "1px solid #e9d5ff" },
    bigIcon: { fontSize: "2rem", marginBottom: "0.75rem" },
    channelMethod: { fontSize: "0.95rem", fontWeight: 700, color: "#4c1d95", marginBottom: "0.5rem" },
    small: { color: "#64748b", fontSize: "0.83rem", lineHeight: 1.5 },
    processGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" },
    processCard: { background: "linear-gradient(135deg, #f5f3ff, #ede9fe)", borderRadius: "14px", padding: "1.5rem", borderLeft: "4px solid #7c3aed" },
    processNum: { fontSize: "2rem", fontWeight: 900, color: "#ddd6fe", marginBottom: "0.5rem" },
    processTitle: { fontSize: "1rem", fontWeight: 700, color: "#4c1d95", marginBottom: "0.5rem" },
    actGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" },
    actCard: { background: "#f8fafc", borderRadius: "12px", padding: "1.25rem", textAlign: "center" },
    actName: { fontSize: "0.95rem", fontWeight: 700, color: "#1e3a5f", margin: "0.5rem 0 0.4rem" },
    crisis: { background: "linear-gradient(135deg, #7f1d1d, #dc2626)", borderRadius: "16px", padding: "2rem", marginBottom: "1.5rem" },
    crisisTitle: { fontSize: "1.4rem", fontWeight: 800, color: "#fff", marginBottom: "0.5rem" },
    crisisSub: { color: "#fca5a5", fontSize: "0.9rem", marginBottom: "1.5rem" },
    crisisGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" },
    crisisCard: { background: "rgba(255,255,255,0.12)", borderRadius: "12px", padding: "1.5rem", textAlign: "center" },
    crisisType: { color: "#fca5a5", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "0.25rem" },
    crisisName: { fontSize: "1rem", fontWeight: 700, color: "#fff", marginBottom: "0.75rem" },
    crisisNum: { fontSize: "1.4rem", fontWeight: 900, color: "#fbbf24", marginBottom: "0.5rem" },
    small2: { color: "#fca5a5", fontSize: "0.82rem" },
};
