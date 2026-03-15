import { useEffect, useRef, useState } from "react";
import api from "../utils/api";

function GradeRing({ value, max = 10, color, size = 100 }) {
    const r = (size - 16) / 2;
    const circ = 2 * Math.PI * r;
    const fill = (value / max) * circ;
    return (
        <svg width={size} height={size} style={{ display: "block" }}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth={10} />
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={10}
                strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
                transform={`rotate(-90 ${size / 2} ${size / 2})`} />
            <text x="50%" y="50%" textAnchor="middle" dy="0.35em"
                fontSize={size / 5} fontWeight={800} fill={color}>{value || "—"}</text>
        </svg>
    );
}

export default function Profile() {
    const [student, setStudent] = useState(null);
    const [form, setForm] = useState({});
    const [saved, setSaved] = useState(false);
    const [photo, setPhoto] = useState(null);
    const [activeSem, setActiveSem] = useState(0);
    const [tab, setTab] = useState("overview");
    const fileRef = useRef();

    useEffect(() => {
        api.get("/profile").then(r => {
            setStudent(r.data);
            setForm({
                phone: r.data.phone || "",
                gender: r.data.gender || "",
                dateOfBirth: r.data.dateOfBirth ? r.data.dateOfBirth.slice(0, 10) : "",
                section: r.data.section || "",
                course: r.data.course || "",
                scholarshipName: r.data.scholarshipName || "",
                hostelResident: r.data.hostelResident || false,
                hostelBlock: r.data.hostelBlock || "",
                busRoute: r.data.busRoute || "",
                parentName: r.data.parentName || "",
                parentPhone: r.data.parentPhone || "",
                parentRelation: r.data.parentRelation || "",
                address: {
                    street: r.data.address?.street || "",
                    city: r.data.address?.city || "",
                    state: r.data.address?.state || "",
                    pincode: r.data.address?.pincode || "",
                    country: r.data.address?.country || "India",
                },
            });
        });
        const saved = localStorage.getItem("profilePhoto");
        if (saved) setPhoto(saved);
    }, []);

    const handleSave = async () => {
        await api.put("/profile", form);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    const handlePhoto = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            setPhoto(ev.target.result);
            localStorage.setItem("profilePhoto", ev.target.result);
            api.put("/profile", { profilePhoto: ev.target.result });
        };
        reader.readAsDataURL(file);
    };

    const setField = (key, val) => setForm(f => ({ ...f, [key]: val }));
    const setAddr = (key, val) => setForm(f => ({ ...f, address: { ...f.address, [key]: val } }));

    if (!student) return (
        <div style={s.loadWrap}>
            <div style={s.spinner} />
            <p style={{ color: "#64748b", marginTop: 16 }}>Loading your profile…</p>
        </div>
    );

    const initials = student.name.split(" ").map(w => w[0]).join("").slice(0, 2);
    const cgpa = student.cgpa || 0;
    const attendance = student.attendance || 0;
    const semesters = student.semesters || [];
    const cgpaColor = cgpa >= 9 ? "#16a34a" : cgpa >= 7.5 ? "#2563eb" : cgpa >= 6 ? "#f59e0b" : cgpa > 0 ? "#dc2626" : "#94a3b8";
    const attColor = attendance >= 85 ? "#16a34a" : attendance >= 75 ? "#f59e0b" : attendance > 0 ? "#dc2626" : "#94a3b8";

    return (
        <div style={s.page}>
            {/* ── Hero Banner ── */}
            <div style={s.hero}>
                <div style={s.heroOverlay} />
                <div style={s.heroContent}>
                    <div style={s.avatarWrap}>
                        <div style={s.avatarRing}>
                            {photo
                                ? <img src={photo} alt="Profile" style={s.avatarImg} />
                                : <div style={s.avatarInitials}>{initials}</div>
                            }
                        </div>
                        <button onClick={() => fileRef.current.click()} style={s.cameraBtn} title="Upload photo">📷</button>
                        <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
                    </div>

                    <div style={s.heroText}>
                        <h1 style={s.heroName}>{student.name}</h1>
                        <p style={s.heroMeta}>
                            {student.branch?.toUpperCase()}{student.course ? ` – ${student.course}` : ""} · Year {student.year}
                            {student.section ? ` · Section ${student.section}` : ""} · ID: {student.studentId}
                        </p>
                        <div style={s.heroBadges}>
                            <span style={s.badge}>🎓 Student</span>
                            {attendance > 0 && <span style={{ ...s.badge, background: attendance >= 85 ? "#dcfce7" : "#fef9c3", color: attendance >= 85 ? "#166534" : "#854d0e" }}>
                                📅 {attendance}% Attendance
                            </span>}
                            {cgpa > 0 && <span style={{ ...s.badge, background: "#eff6ff", color: "#1d4ed8" }}>
                                🏆 CGPA {cgpa}
                            </span>}
                            {student.hostelResident && <span style={{ ...s.badge, background: "#f5f3ff", color: "#6d28d9" }}>🏠 Hostel</span>}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Tabs ── */}
            <div style={s.tabBar}>
                {[
                    { key: "overview", label: "📊 Overview" },
                    { key: "academic", label: "📚 Academic" },
                    { key: "settings", label: "⚙️ Settings" },
                ].map(t => (
                    <button key={t.key} onClick={() => setTab(t.key)}
                        style={{ ...s.tab, ...(tab === t.key ? s.tabActive : {}) }}>
                        {t.label}
                    </button>
                ))}
            </div>

            <div style={s.body}>

                {/* ── OVERVIEW TAB ── */}
                {tab === "overview" && (
                    <div style={s.grid3}>
                        {/* CGPA card */}
                        <div style={{ ...s.card, textAlign: "center" }}>
                            <div style={s.cardTitle}>Cumulative GPA</div>
                            <div style={{ display: "flex", justifyContent: "center", margin: "1rem 0" }}>
                                <GradeRing value={cgpa || "—"} max={10} color={cgpaColor} size={120} />
                            </div>
                            <div style={{ fontSize: "0.85rem", color: "#64748b" }}>Out of 10.0</div>
                            {cgpa > 0 && <div style={{ marginTop: "0.75rem", padding: "6px 16px", borderRadius: 20, display: "inline-block", background: `${cgpaColor}18`, color: cgpaColor, fontWeight: 700, fontSize: "0.85rem" }}>
                                {cgpa >= 9 ? "🌟 Outstanding" : cgpa >= 7.5 ? "✅ Good Standing" : cgpa >= 6 ? "⚠️ Average" : "❌ At Risk"}
                            </div>}
                            {cgpa === 0 && <div style={{ marginTop: "0.75rem", fontSize: "0.8rem", color: "#94a3b8" }}>Not set yet</div>}
                        </div>

                        {/* Attendance ring */}
                        <div style={{ ...s.card, textAlign: "center" }}>
                            <div style={s.cardTitle}>Attendance</div>
                            <div style={{ display: "flex", justifyContent: "center", margin: "1rem 0" }}>
                                <GradeRing value={attendance ? `${attendance}%` : "—"} max={100} color={attColor} size={120} />
                            </div>
                            <div style={{ fontSize: "0.85rem", color: "#64748b" }}>Overall %</div>
                            {attendance > 0 && <div style={{ marginTop: "0.75rem", padding: "6px 16px", borderRadius: 20, display: "inline-block", background: `${attColor}18`, color: attColor, fontWeight: 700, fontSize: "0.85rem" }}>
                                {attendance >= 85 ? "✅ Eligible" : attendance >= 75 ? "⚠️ Low" : "❌ Shortage"}
                            </div>}
                        </div>

                        {/* Academic quick info */}
                        <div style={s.card}>
                            <div style={s.cardTitle}>📋 Academic Info</div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.5rem" }}>
                                {[
                                    ["Branch", student.branch?.toUpperCase()],
                                    ["Course", student.course || "—"],
                                    ["Section", student.section || "—"],
                                    ["Year", `Year ${student.year}`],
                                    ["Semester", student.semester ? `Sem ${student.semester}` : "—"],
                                    ["Backlogs", student.backlogs ?? "0"],
                                    ["Admission Year", student.admissionYear || "—"],
                                    ["Graduation Year", student.graduationYear || "—"],
                                ].map(([label, val], i) => (
                                    <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", padding: "4px 0", borderBottom: "1px solid #f1f5f9" }}>
                                        <span style={{ color: "#94a3b8", fontWeight: 600 }}>{label}</span>
                                        <span style={{ color: "#1e293b", fontWeight: 700 }}>{val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Personal info full */}
                        <div style={{ ...s.card, gridColumn: "span 3" }}>
                            <div style={s.cardTitle}>🪪 Personal Information</div>
                            <div style={s.infoGrid}>
                                {[
                                    { label: "Student ID", val: student.studentId },
                                    { label: "Email", val: student.email },
                                    { label: "Phone", val: student.phone || "—" },
                                    { label: "Gender", val: student.gender || "—" },
                                    { label: "Date of Birth", val: student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString("en-IN") : "—" },
                                    { label: "Nationality", val: student.nationality || "—" },
                                    { label: "Address", val: student.address?.city ? `${student.address.city}, ${student.address.state} ${student.address.pincode}` : "—" },
                                    { label: "Hostel", val: student.hostelResident ? `Yes${student.hostelBlock ? ` (${student.hostelBlock})` : ""}` : "Day Scholar" },
                                    { label: "Bus Route", val: student.busRoute || "—" },
                                    { label: "Scholarship", val: student.scholarshipName || "—" },
                                    { label: "Parent", val: student.parentName || "—" },
                                    { label: "Parent Phone", val: student.parentPhone || "—" },
                                ].map((item, i) => (
                                    <div key={i} style={s.infoItem}>
                                        <span style={s.infoLabel}>{item.label}</span>
                                        <span style={s.infoVal}>{item.val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── ACADEMIC TAB ── */}
                {tab === "academic" && (
                    <div>
                        {semesters.length === 0 ? (
                            <div style={{ ...s.card, textAlign: "center", padding: "3rem", marginTop: "1.25rem" }}>
                                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📚</div>
                                <h3 style={{ color: "#1e3a5f" }}>No semester records yet</h3>
                                <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Semester data will appear here once added to your profile.</p>
                            </div>
                        ) : (
                            <div>
                                <div style={s.semTabs}>
                                    {semesters.map((sm, i) => (
                                        <button key={i} onClick={() => setActiveSem(i)}
                                            style={{ ...s.semTab, ...(activeSem === i ? s.semTabActive : {}) }}>
                                            Sem {sm.semester}
                                        </button>
                                    ))}
                                </div>
                                <div style={s.grid3}>
                                    <div style={{ ...s.card, textAlign: "center" }}>
                                        <div style={s.cardTitle}>Semester GPA</div>
                                        <div style={{ display: "flex", justifyContent: "center", margin: "1rem 0" }}>
                                            <GradeRing value={semesters[activeSem]?.sgpa || "—"} max={10}
                                                color={semesters[activeSem]?.sgpa >= 8.5 ? "#16a34a" : semesters[activeSem]?.sgpa >= 7.5 ? "#2563eb" : "#f59e0b"}
                                                size={110} />
                                        </div>
                                        <div style={{ fontSize: "0.82rem", color: "#64748b" }}>Sem {semesters[activeSem]?.semester}</div>
                                    </div>

                                    <div style={{ ...s.card, gridColumn: "span 2" }}>
                                        <div style={s.cardTitle}>📝 Internal Marks</div>
                                        {(semesters[activeSem]?.internals || []).length === 0
                                            ? <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>No internal marks recorded for this semester.</p>
                                            : (
                                                <div style={s.internalsTable}>
                                                    <div style={s.internalsHead}>
                                                        <span>Subject</span><span>Marks</span><span>Status</span>
                                                    </div>
                                                    {semesters[activeSem].internals.map((item, j) => {
                                                        const pct = (item.marks / (item.maxMarks || 100)) * 100;
                                                        const status = pct >= 85 ? { label: "Excellent", color: "#16a34a", bg: "#dcfce7" }
                                                            : pct >= 70 ? { label: "Good", color: "#2563eb", bg: "#dbeafe" }
                                                                : { label: "Average", color: "#f59e0b", bg: "#fef9c3" };
                                                        return (
                                                            <div key={j} style={s.internalsRow}>
                                                                <span style={s.subjectName}>{item.subject}</span>
                                                                <div style={s.markBarWrap}>
                                                                    <div style={{ ...s.markBar, width: `${pct}%`, background: status.color }} />
                                                                    <span style={s.markNum}>{item.marks}/{item.maxMarks || 100}</span>
                                                                </div>
                                                                <span style={{ ...s.statusBadge, color: status.color, background: status.bg }}>{status.label}</span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )
                                        }
                                    </div>

                                    <div style={{ ...s.card, gridColumn: "span 3" }}>
                                        <div style={s.cardTitle}>🏅 Overall Academic Summary</div>
                                        <div style={s.summaryRow}>
                                            {[
                                                { label: "CGPA", val: cgpa || "—", color: cgpaColor },
                                                { label: "Attendance", val: attendance ? `${attendance}%` : "—", color: attColor },
                                                { label: "Semester", val: student.semester ? `Sem ${student.semester}` : "—", color: "#7c3aed" },
                                                { label: "Active Backlogs", val: student.backlogs ?? 0, color: student.backlogs > 0 ? "#dc2626" : "#16a34a" },
                                            ].map((it, i) => (
                                                <div key={i} style={{ ...s.summaryCard, borderTop: `4px solid ${it.color}` }}>
                                                    <div style={{ ...s.summaryVal, color: it.color }}>{it.val}</div>
                                                    <div style={s.summaryLabel}>{it.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ── SETTINGS TAB ── */}
                {tab === "settings" && (
                    <div style={s.settingsWrap}>
                        {/* Photo */}
                        <div style={s.card}>
                            <div style={s.cardTitle}>📷 Profile Photo</div>
                            <div style={s.photoRow}>
                                {photo ? <img src={photo} alt="Profile" style={s.photoPreview} />
                                    : <div style={s.photoPlaceholder}>{initials}</div>}
                                <div>
                                    <button onClick={() => fileRef.current.click()} style={s.uploadBtn}>Upload New Photo</button>
                                    {photo && <button onClick={() => { setPhoto(null); localStorage.removeItem("profilePhoto"); api.put("/profile", { profilePhoto: "" }); }} style={s.removeBtn}>Remove Photo</button>}
                                    <p style={s.photoHint}>Supported: JPG, PNG, WEBP · Max 5MB</p>
                                </div>
                            </div>
                            <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
                        </div>

                        {/* Personal */}
                        <div style={s.card}>
                            <div style={s.cardTitle}>👤 Personal Details</div>
                            <div style={s.formGrid}>
                                <div style={s.formField}><label style={s.settingsLabel}>Phone</label><input style={s.input} value={form.phone} onChange={e => setField("phone", e.target.value)} placeholder="9876543210" /></div>
                                <div style={s.formField}><label style={s.settingsLabel}>Gender</label>
                                    <select style={s.input} value={form.gender} onChange={e => setField("gender", e.target.value)}>
                                        <option value="">Select</option>
                                        <option>Male</option><option>Female</option><option>Other</option>
                                    </select>
                                </div>
                                <div style={s.formField}><label style={s.settingsLabel}>Date of Birth</label><input style={s.input} type="date" value={form.dateOfBirth} onChange={e => setField("dateOfBirth", e.target.value)} /></div>
                                <div style={s.formField}><label style={s.settingsLabel}>Section</label><input style={s.input} value={form.section} onChange={e => setField("section", e.target.value)} placeholder="A / B / C" /></div>
                                <div style={{ ...s.formField, gridColumn: "span 2" }}><label style={s.settingsLabel}>Course</label><input style={s.input} value={form.course} onChange={e => setField("course", e.target.value)} placeholder="e.g. B.Tech – AI & ML" /></div>
                                <div style={{ ...s.formField, gridColumn: "span 2" }}><label style={s.settingsLabel}>Scholarship</label><input style={s.input} value={form.scholarshipName} onChange={e => setField("scholarshipName", e.target.value)} placeholder="Scholarship name if any" /></div>
                            </div>
                        </div>

                        {/* Address */}
                        <div style={s.card}>
                            <div style={s.cardTitle}>📍 Address</div>
                            <div style={s.formGrid}>
                                <div style={{ ...s.formField, gridColumn: "span 2" }}><label style={s.settingsLabel}>Street / Area</label><input style={s.input} value={form.address?.street} onChange={e => setAddr("street", e.target.value)} placeholder="House no, street, area" /></div>
                                <div style={s.formField}><label style={s.settingsLabel}>City</label><input style={s.input} value={form.address?.city} onChange={e => setAddr("city", e.target.value)} placeholder="City" /></div>
                                <div style={s.formField}><label style={s.settingsLabel}>State</label><input style={s.input} value={form.address?.state} onChange={e => setAddr("state", e.target.value)} placeholder="State" /></div>
                                <div style={s.formField}><label style={s.settingsLabel}>Pincode</label><input style={s.input} value={form.address?.pincode} onChange={e => setAddr("pincode", e.target.value)} placeholder="500001" /></div>
                                <div style={s.formField}><label style={s.settingsLabel}>Country</label><input style={s.input} value={form.address?.country} onChange={e => setAddr("country", e.target.value)} placeholder="India" /></div>
                            </div>
                        </div>

                        {/* Campus */}
                        <div style={s.card}>
                            <div style={s.cardTitle}>🏠 Campus & Transport</div>
                            <div style={s.formGrid}>
                                <div style={s.formField}>
                                    <label style={s.settingsLabel}>Hostel Resident</label>
                                    <select style={s.input} value={form.hostelResident ? "yes" : "no"} onChange={e => setField("hostelResident", e.target.value === "yes")}>
                                        <option value="no">No (Day Scholar)</option>
                                        <option value="yes">Yes</option>
                                    </select>
                                </div>
                                <div style={s.formField}><label style={s.settingsLabel}>Hostel Block</label><input style={s.input} value={form.hostelBlock} onChange={e => setField("hostelBlock", e.target.value)} placeholder="e.g. Block-C" /></div>
                                <div style={{ ...s.formField, gridColumn: "span 2" }}><label style={s.settingsLabel}>Bus Route</label><input style={s.input} value={form.busRoute} onChange={e => setField("busRoute", e.target.value)} placeholder="e.g. Route 7 – Guntur" /></div>
                            </div>
                        </div>

                        {/* Guardian */}
                        <div style={s.card}>
                            <div style={s.cardTitle}>👨‍👩‍👦 Parent / Guardian</div>
                            <div style={s.formGrid}>
                                <div style={s.formField}><label style={s.settingsLabel}>Name</label><input style={s.input} value={form.parentName} onChange={e => setField("parentName", e.target.value)} placeholder="Parent's full name" /></div>
                                <div style={s.formField}><label style={s.settingsLabel}>Phone</label><input style={s.input} value={form.parentPhone} onChange={e => setField("parentPhone", e.target.value)} placeholder="Parent's phone" /></div>
                                <div style={{ ...s.formField, gridColumn: "span 2" }}>
                                    <label style={s.settingsLabel}>Relation</label>
                                    <select style={s.input} value={form.parentRelation} onChange={e => setField("parentRelation", e.target.value)}>
                                        <option value="">Select</option>
                                        <option>Father</option><option>Mother</option><option>Guardian</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <button style={{ ...s.saveBtn, ...(saved ? s.savedBtn : {}), padding: "14px 32px", fontSize: "1rem", borderRadius: "12px" }} onClick={handleSave}>
                            {saved ? "✓ All Changes Saved!" : "💾 Save All Changes"}
                        </button>
                    </div>
                )}
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

const s = {
    page: { minHeight: "100vh", background: "#f1f5f9", fontFamily: "'Segoe UI', sans-serif" },
    loadWrap: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60vh" },
    spinner: { width: 40, height: 40, border: "4px solid #e2e8f0", borderTop: "4px solid #1e3a5f", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
    // Hero
    hero: { background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 60%, #7c3aed 100%)", padding: "2.5rem 2rem 5rem", position: "relative" },
    heroOverlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.08)" },
    heroContent: { maxWidth: "900px", margin: "0 auto", display: "flex", alignItems: "flex-end", gap: "2rem", position: "relative", zIndex: 1 },
    avatarWrap: { position: "relative", flexShrink: 0 },
    avatarRing: { width: 110, height: 110, borderRadius: "50%", border: "4px solid rgba(255,255,255,0.6)", overflow: "hidden", background: "#1e3a5f" },
    avatarImg: { width: "100%", height: "100%", objectFit: "cover" },
    avatarInitials: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: 800, color: "#fff" },
    cameraBtn: { position: "absolute", bottom: 2, right: 2, width: 30, height: 30, borderRadius: "50%", background: "#fff", border: "2px solid #e2e8f0", cursor: "pointer", fontSize: "0.85rem", display: "flex", alignItems: "center", justifyContent: "center" },
    heroText: { flex: 1, paddingBottom: "0.5rem" },
    heroName: { fontSize: "1.9rem", fontWeight: 900, color: "#fff", marginBottom: "0.3rem" },
    heroMeta: { color: "rgba(255,255,255,0.8)", fontSize: "0.9rem", marginBottom: "0.75rem" },
    heroBadges: { display: "flex", gap: "0.5rem", flexWrap: "wrap" },
    badge: { background: "rgba(255,255,255,0.2)", color: "#fff", padding: "4px 12px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: 600 },
    // Tabs
    tabBar: { maxWidth: "900px", margin: "-2rem auto 0", padding: "0 2rem", display: "flex", gap: "0.5rem", position: "relative", zIndex: 2 },
    tab: { padding: "10px 20px", borderRadius: "10px 10px 0 0", border: "none", cursor: "pointer", background: "rgba(255,255,255,0.5)", color: "#475569", fontWeight: 600, fontSize: "0.88rem", backdropFilter: "blur(4px)" },
    tabActive: { background: "#fff", color: "#1e3a5f", boxShadow: "0 -2px 8px rgba(0,0,0,0.08)" },
    // Body
    body: { maxWidth: "900px", margin: "0 auto", padding: "0 2rem 3rem" },
    grid3: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem", paddingTop: "1.25rem" },
    card: { background: "#fff", borderRadius: "14px", padding: "1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
    cardTitle: { fontSize: "0.9rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "1rem" },
    // CGPA ring
    sgpaRow: { display: "flex", gap: "1rem", alignItems: "flex-end", height: 120, paddingTop: "1rem" },
    sgpaBlock: { display: "flex", flexDirection: "column", alignItems: "center", flex: 1, gap: "4px" },
    sgpaBar: { width: "100%", height: 90, background: "#f1f5f9", borderRadius: "6px 6px 0 0", display: "flex", alignItems: "flex-end" },
    sgpaFill: { width: "100%", borderRadius: "6px 6px 0 0", transition: "height 0.5s ease" },
    sgpaVal: { fontSize: "0.85rem", fontWeight: 800, color: "#1e3a5f" },
    sgpaLabel: { fontSize: "0.72rem", color: "#64748b" },
    // Personal info
    infoGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" },
    infoItem: { background: "#f8fafc", borderRadius: "10px", padding: "0.9rem 1rem", display: "flex", flexDirection: "column", gap: "3px" },
    infoLabel: { fontSize: "0.72rem", color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" },
    infoVal: { fontSize: "0.92rem", color: "#1e293b", fontWeight: 600 },
    // Sem tabs
    semTabs: { display: "flex", gap: "0.5rem", paddingTop: "1.25rem", flexWrap: "wrap" },
    semTab: { padding: "8px 18px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600, color: "#64748b" },
    semTabActive: { background: "#1e3a5f", color: "#fff", border: "1px solid #1e3a5f" },
    // Internals
    internalsTable: { display: "flex", flexDirection: "column", gap: "0.75rem" },
    internalsHead: { display: "grid", gridTemplateColumns: "140px 1fr 90px", gap: "1rem", fontSize: "0.72rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", paddingBottom: "0.5rem", borderBottom: "1px solid #f1f5f9" },
    internalsRow: { display: "grid", gridTemplateColumns: "140px 1fr 90px", gap: "1rem", alignItems: "center" },
    subjectName: { fontSize: "0.88rem", fontWeight: 600, color: "#1e293b" },
    markBarWrap: { display: "flex", alignItems: "center", gap: "0.75rem" },
    markBar: { height: 8, borderRadius: 4, transition: "width 0.5s ease" },
    markNum: { fontSize: "0.8rem", color: "#475569", fontWeight: 700, whiteSpace: "nowrap" },
    statusBadge: { padding: "3px 10px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: 700, textAlign: "center" },
    // Summary
    summaryRow: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" },
    summaryCard: { background: "#f8fafc", borderRadius: "12px", padding: "1.25rem", textAlign: "center" },
    summaryVal: { fontSize: "1.5rem", fontWeight: 900, marginBottom: "4px" },
    summaryLabel: { fontSize: "0.78rem", color: "#64748b", fontWeight: 600 },
    // Settings
    settingsWrap: { display: "flex", flexDirection: "column", gap: "1.25rem", paddingTop: "1.25rem" },
    photoRow: { display: "flex", alignItems: "center", gap: "1.5rem", marginTop: "0.5rem" },
    photoPreview: { width: 80, height: 80, borderRadius: "50%", objectFit: "cover", border: "3px solid #e2e8f0" },
    photoPlaceholder: { width: 80, height: 80, borderRadius: "50%", background: "#1e3a5f", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 800 },
    uploadBtn: { background: "#1e3a5f", color: "#fff", border: "none", padding: "9px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.88rem", display: "block", marginBottom: "0.5rem" },
    removeBtn: { background: "transparent", color: "#dc2626", border: "1px solid #fca5a5", padding: "7px 16px", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.82rem", display: "block", marginBottom: "0.5rem" },
    photoHint: { fontSize: "0.75rem", color: "#94a3b8", marginTop: "4px" },
    settingsRow: { marginBottom: "0.5rem" },
    settingsLabel: { display: "block", fontSize: "0.82rem", fontWeight: 700, color: "#374151", marginBottom: "0.5rem" },
    inputRow: { display: "flex", gap: "0.75rem" },
    input: { flex: 1, padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontSize: "0.92rem", outline: "none" },
    saveBtn: { background: "#1e3a5f", color: "#fff", border: "none", padding: "10px 22px", borderRadius: "8px", cursor: "pointer", fontWeight: 700, fontSize: "0.88rem", transition: "background 0.2s" },
    savedBtn: { background: "#16a34a" },
    formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "0.5rem" },
    formField: { display: "flex", flexDirection: "column", gap: "4px" },
};