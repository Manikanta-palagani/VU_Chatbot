import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function Counsellors() {
    const { isLoggedIn } = useAuth();
    const [counsellors, setCounsellors] = useState([]);

    useEffect(() => {
        const endpoint = isLoggedIn ? "/counsellors/details" : "/counsellors";
        api.get(endpoint).then(r => setCounsellors(r.data)).catch(() => { });
    }, [isLoggedIn]);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Student Counselling Services</h1>
                <p style={styles.sub}>Confidential support for academic stress, anxiety, personal challenges, and wellness</p>
            </div>

            {!isLoggedIn && (
                <div style={styles.loginBanner}>
                    🔒 This service is available to registered Vignan University students only.
                    <Link to="/login" style={styles.bannerLink}> Login</Link> or
                    <Link to="/register" style={styles.bannerLink}> Activate your account</Link> to access full counsellor details and booking.
                </div>
            )}

            <div style={styles.grid}>
                {counsellors.map((c, i) => (
                    <div key={i} style={styles.card}>
                        <div style={styles.avatar}>{c.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
                        <h3 style={styles.name}>{c.name}</h3>
                        <p style={styles.spec}>{c.specialization}</p>
                        {isLoggedIn && (
                            <div style={styles.details}>
                                <p>📧 {c.email}</p>
                                <p>📞 {c.phone}</p>
                                <p>🕐 {c.availability}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {isLoggedIn && (
                <div style={styles.infoBox}>
                    <h3 style={styles.infoTitle}>How to Book an Appointment</h3>
                    <p style={styles.infoText}>Walk-in at Student Welfare Block • Email the counsellor directly • Call Student Affairs: <strong>+91-863-2344700 Ext. 200</strong> • Book via Student Portal under Student Services → Counselling</p>
                    <div style={styles.crisis}>
                        <strong>🆘 Crisis Support</strong>
                        <p>iCall 24/7: <strong>9152987821</strong> &nbsp;|&nbsp; Vandrevala Foundation: <strong>1860-2662-345</strong></p>
                    </div>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: { maxWidth: "1000px", margin: "0 auto", padding: "2rem" },
    header: { textAlign: "center", marginBottom: "2rem" },
    title: { fontSize: "2rem", fontWeight: 800, color: "#1e3a5f" },
    sub: { color: "#64748b", marginTop: "0.5rem" },
    loginBanner: {
        background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "10px",
        padding: "1rem 1.5rem", marginBottom: "2rem", color: "#92400e", fontSize: "0.95rem"
    },
    bannerLink: { color: "#2563eb", fontWeight: 600 },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" },
    card: {
        background: "#fff", borderRadius: "14px", padding: "2rem", textAlign: "center",
        boxShadow: "0 2px 12px rgba(0,0,0,0.07)"
    },
    avatar: {
        width: "64px", height: "64px", borderRadius: "50%", background: "#1e3a5f",
        color: "#fff", fontSize: "1.4rem", fontWeight: 700, display: "flex",
        alignItems: "center", justifyContent: "center", margin: "0 auto 1rem"
    },
    name: { fontSize: "1.1rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "0.25rem" },
    spec: { color: "#64748b", fontSize: "0.88rem", marginBottom: "1rem" },
    details: {
        textAlign: "left", color: "#475569", fontSize: "0.88rem",
        lineHeight: 2, borderTop: "1px solid #f1f5f9", paddingTop: "1rem"
    },
    infoBox: { background: "#eff6ff", borderRadius: "12px", padding: "1.5rem", marginTop: "2rem" },
    infoTitle: { fontWeight: 700, color: "#1e3a5f", marginBottom: "0.5rem" },
    infoText: { color: "#475569", lineHeight: 1.8, fontSize: "0.95rem" },
    crisis: {
        background: "#fee2e2", borderRadius: "8px", padding: "1rem",
        marginTop: "1rem", color: "#7f1d1d"
    },
};