import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Applications() {
    const [available, setAvailable] = useState([]);
    const [myApps, setMyApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState("");

    useEffect(() => {
        Promise.all([
            api.get("/applications/available"),
            api.get("/applications"),
        ]).then(([a, b]) => {
            setAvailable(a.data);
            setMyApps(b.data);
        }).finally(() => setLoading(false));
    }, []);

    const apply = async (courseId) => {
        try {
            const { data } = await api.post("/applications", { courseId });
            setMyApps(prev => [...prev, data]);
            setMsg("Application submitted successfully!");
            setTimeout(() => setMsg(""), 3000);
        } catch (err) {
            setMsg(err.response?.data?.message || "Failed to apply");
            setTimeout(() => setMsg(""), 3000);
        }
    };

    const appliedIds = myApps.map(a => a.course._id);

    if (loading) return <div style={styles.loading}>Loading...</div>;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Extra Course Applications</h1>
                <p style={styles.sub}>Apply for additional courses available for your branch</p>
            </div>

            {msg && <div style={styles.toast}>{msg}</div>}

            <div style={styles.grid}>
                {available.map(course => {
                    const applied = appliedIds.includes(course._id);
                    return (
                        <div key={course._id} style={styles.card}>
                            <h3 style={styles.courseName}>{course.name}</h3>
                            <p style={styles.courseDesc}>{course.description}</p>
                            <div style={styles.meta}>
                                <span style={styles.duration}>⏱ {course.duration}</span>
                                <span style={styles.seats}>💺 {course.seats} seats</span>
                            </div>
                            <button
                                style={applied ? styles.appliedBtn : styles.applyBtn}
                                onClick={() => !applied && apply(course._id)}
                                disabled={applied}
                            >
                                {applied ? "✓ Applied" : "Apply Now"}
                            </button>
                        </div>
                    );
                })}
            </div>

            {myApps.length > 0 && (
                <div style={styles.myApps}>
                    <h2 style={styles.sectionTitle}>My Applications</h2>
                    {myApps.map(app => (
                        <div key={app._id} style={styles.appRow}>
                            <span style={styles.appName}>{app.course.name}</span>
                            <span style={styles[app.status]}>{app.status}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

const styles = {
    loading: { textAlign: "center", padding: "4rem", color: "#64748b" },
    container: { maxWidth: "1000px", margin: "0 auto", padding: "2rem" },
    header: { textAlign: "center", marginBottom: "2rem" },
    title: { fontSize: "2rem", fontWeight: 800, color: "#1e3a5f" },
    sub: { color: "#64748b", marginTop: "0.5rem" },
    toast: {
        background: "#dcfce7", color: "#166534", padding: "12px 20px",
        borderRadius: "8px", marginBottom: "1.5rem", textAlign: "center", fontWeight: 600
    },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" },
    card: {
        background: "#fff", borderRadius: "12px", padding: "1.5rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.07)", display: "flex", flexDirection: "column", gap: "0.75rem"
    },
    courseName: { fontSize: "1rem", fontWeight: 700, color: "#1e3a5f" },
    courseDesc: { color: "#64748b", fontSize: "0.88rem", lineHeight: 1.5 },
    meta: { display: "flex", gap: "1rem" },
    duration: {
        background: "#eff6ff", color: "#1e40af", padding: "3px 10px",
        borderRadius: "20px", fontSize: "0.78rem"
    },
    seats: {
        background: "#f0fdf4", color: "#166534", padding: "3px 10px",
        borderRadius: "20px", fontSize: "0.78rem"
    },
    applyBtn: {
        background: "#1e3a5f", color: "#fff", border: "none", padding: "10px",
        borderRadius: "8px", cursor: "pointer", fontWeight: 600, marginTop: "auto"
    },
    appliedBtn: {
        background: "#dcfce7", color: "#166534", border: "none", padding: "10px",
        borderRadius: "8px", fontWeight: 600, marginTop: "auto", cursor: "default"
    },
    myApps: {
        background: "#fff", borderRadius: "12px", padding: "1.5rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.07)", marginTop: "2rem"
    },
    sectionTitle: { fontSize: "1.2rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "1rem" },
    appRow: {
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0.75rem 0", borderBottom: "1px solid #f1f5f9"
    },
    appName: { fontWeight: 600, color: "#334155" },
    pending: {
        background: "#fef9c3", color: "#854d0e", padding: "3px 12px",
        borderRadius: "20px", fontSize: "0.8rem", fontWeight: 600
    },
    approved: {
        background: "#dcfce7", color: "#166534", padding: "3px 12px",
        borderRadius: "20px", fontSize: "0.8rem", fontWeight: 600
    },
    rejected: {
        background: "#fee2e2", color: "#dc2626", padding: "3px 12px",
        borderRadius: "20px", fontSize: "0.8rem", fontWeight: 600
    },
};