import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function Register() {
    const [form, setForm] = useState({ studentId: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError("");
        try {
            await api.post("/auth/register", form);
            navigate("/verify-otp", { state: { studentId: form.studentId, email: form.email } });
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        } finally { setLoading(false); }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Activate Your Account</h2>
                <p style={styles.sub}>This portal is for Vignan University students only. Your Student ID and email must be registered with the university.</p>
                {error && <div style={styles.error}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input style={styles.input} placeholder="Student ID (e.g. 231FA04B53)"
                        value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} required />
                    <input style={styles.input} placeholder="University Email" type="email"
                        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                    <input style={styles.input} placeholder="Set Password" type="password"
                        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                    <button style={styles.btn} disabled={loading}>
                        {loading ? "Sending OTP..." : "Send OTP"}
                    </button>
                </form>
                <p style={styles.footer}>Already activated? <Link to="/login" style={styles.linkText}>Login</Link></p>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", background: "#f1f5f9"
    },
    card: {
        background: "#fff", padding: "2.5rem", borderRadius: "12px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)", width: "100%", maxWidth: "420px"
    },
    title: { fontSize: "1.6rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "0.25rem" },
    sub: { color: "#64748b", marginBottom: "1.5rem", fontSize: "0.85rem", lineHeight: 1.5 },
    error: {
        background: "#fee2e2", color: "#dc2626", padding: "10px",
        borderRadius: "8px", marginBottom: "1rem", fontSize: "0.9rem"
    },
    input: {
        width: "100%", padding: "12px", border: "1px solid #e2e8f0",
        borderRadius: "8px", marginBottom: "1rem", fontSize: "0.95rem", outline: "none"
    },
    btn: {
        width: "100%", padding: "12px", background: "#1e3a5f", color: "#fff",
        border: "none", borderRadius: "8px", fontSize: "1rem", cursor: "pointer", fontWeight: 600
    },
    footer: { textAlign: "center", marginTop: "1.5rem", color: "#64748b", fontSize: "0.9rem" },
    linkText: { color: "#3b82f6", fontWeight: 600 },
};