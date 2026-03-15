import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError("");
        try {
            const { data } = await api.post("/auth/login", form);
            login(data.token, data.student);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        } finally { setLoading(false); }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Student Login</h2>
                <p style={styles.sub}>Welcome back to Vignan University Portal</p>
                {error && <div style={styles.error}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input style={styles.input} placeholder="University Email" type="email"
                        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                    <input style={styles.input} placeholder="Password" type="password"
                        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                    <button style={styles.btn} disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
                <p style={styles.footer}>New student? <Link to="/register" style={styles.linkText}>Activate your account</Link></p>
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
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)", width: "100%", maxWidth: "400px"
    },
    title: { fontSize: "1.6rem", fontWeight: 700, color: "#1e3a5f", marginBottom: "0.25rem" },
    sub: { color: "#64748b", marginBottom: "1.5rem", fontSize: "0.9rem" },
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