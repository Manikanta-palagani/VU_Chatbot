import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Transportation() {
    const [data, setData] = useState(null);

    useEffect(() => {
        api.get("/transportation").then(r => setData(r.data)).catch(() => { });
    }, []);

    if (!data) return <div style={styles.loading}>Loading...</div>;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Transportation Services</h1>
                <p style={styles.sub}>University bus services connecting campus to surrounding cities and towns</p>
            </div>

            <div style={styles.statsRow}>
                <div style={styles.statCard}><span style={styles.statNum}>{data.totalBuses}</span><span style={styles.statLabel}>Total Buses</span></div>
                <div style={styles.statCard}><span style={styles.statNum}>{data.studentsServed.toLocaleString()}+</span><span style={styles.statLabel}>Students Served</span></div>
                <div style={styles.statCard}><span style={styles.statNum}>{data.routes.length}</span><span style={styles.statLabel}>Routes</span></div>
                <div style={styles.statCard}><span style={styles.statNum}>24/7</span><span style={styles.statLabel}>Emergency Vehicle</span></div>
            </div>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>🗺️ Bus Routes</h2>
                <div style={styles.routesGrid}>
                    {data.routes.map((r, i) => (
                        <div key={i} style={styles.routeTag}>{r}</div>
                    ))}
                </div>
            </div>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>📞 Transport Coordinators</h2>
                <div style={styles.coordGrid}>
                    {data.coordinators.map((c, i) => (
                        <div key={i} style={styles.coordCard}>
                            <h3 style={styles.coordName}>{c.name}</h3>
                            <p style={styles.coordPhone}>📱 {c.phone}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>🏠 Hostel Accommodation</h2>
                <div style={styles.hostelGrid}>
                    <div style={styles.hostelCard}>
                        <h3>❄️ AC Rooms</h3>
                        <p>Hostel Fee: ₹{data.hostel.ac.fee.toLocaleString()}/yr</p>
                        <p>Registration: ₹{data.hostel.ac.registration.toLocaleString()}</p>
                        <strong style={styles.total}>Total: ₹{data.hostel.ac.total.toLocaleString()}/yr</strong>
                    </div>
                    <div style={styles.hostelCard}>
                        <h3>🌀 Non-AC Rooms</h3>
                        <p>Hostel Fee: ₹{data.hostel.nonAc.fee.toLocaleString()}/yr</p>
                        <p>Registration: ₹{data.hostel.nonAc.registration.toLocaleString()}</p>
                        <strong style={styles.total}>Total: ₹{data.hostel.nonAc.total.toLocaleString()}/yr</strong>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    loading: { textAlign: "center", padding: "4rem", color: "#64748b" },
    container: { maxWidth: "1000px", margin: "0 auto", padding: "2rem" },
    header: { textAlign: "center", marginBottom: "2rem" },
    title: { fontSize: "2rem", fontWeight: 800, color: "#1e3a5f" },
    sub: { color: "#64748b", marginTop: "0.5rem" },
    statsRow: { display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2rem" },
    statCard: {
        background: "#1e3a5f", color: "#fff", padding: "1.5rem 2rem",
        borderRadius: "12px", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px"
    },
    statNum: { fontSize: "1.8rem", fontWeight: 800 },
    statLabel: { fontSize: "0.8rem", color: "#93c5fd" },
    section: {
        background: "#fff", borderRadius: "12px", padding: "1.5rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: "1.5rem"
    },
    sectionTitle: { fontSize: "1.2rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "1rem" },
    routesGrid: { display: "flex", flexWrap: "wrap", gap: "0.5rem" },
    routeTag: {
        background: "#eff6ff", color: "#1e40af", padding: "6px 14px",
        borderRadius: "20px", fontSize: "0.85rem", fontWeight: 500
    },
    coordGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" },
    coordCard: { background: "#f8fafc", padding: "1.25rem", borderRadius: "10px" },
    coordName: { fontWeight: 700, color: "#1e3a5f", marginBottom: "4px" },
    coordPhone: { color: "#475569", fontSize: "0.95rem" },
    hostelGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
    hostelCard: { background: "#f8fafc", padding: "1.25rem", borderRadius: "10px", lineHeight: 1.8 },
    total: { color: "#1e3a5f", display: "block", marginTop: "4px" },
};