import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function VerifyOTP() {
    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const { state } = useLocation();

    if (!state?.studentId) {
        navigate("/register");
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError("");
        try {
            const { data } = await api.post("/auth/verify-otp", {
                studentId: state.studentId,
                email: state.email,
                otp,
            });
            login(data.token, data.student);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "OTP verification failed");
        } finally { setLoading(false); }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Verify Your Email</h2>
                <p style={styles.sub}>We sent a 6-digit OTP to <strong>{state.email}</strong>. Enter it below to activate your account.</p>
                {error && <div style={styles.error}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input style={{ ...styles.input, textAlign: "center", fontSize: "1.5rem", letterSpacing: "8px" }}
                        placeholder="000000" maxLength={6} value={otp}
                        onChange={e => setOtp(e.target.value)} required />
                    <button style={styles.btn} disabled={loading}>
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>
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
    sub: { color: "#64748b", marginBottom: "1.5rem", fontSize: "0.88rem", lineHeight: 1.6 },
    error: {
        background: "#fee2e2", color: "#dc2626", padding: "10px",
        borderRadius: "8px", marginBottom: "1rem", fontSize: "0.9rem"
    },
    input: {
        width: "100%", padding: "12px", border: "1px solid #e2e8f0",
        borderRadius: "8px", marginBottom: "1rem", outline: "none"
    },
    btn: {
        width: "100%", padding: "12px", background: "#1e3a5f", color: "#fff",
        border: "none", borderRadius: "8px", fontSize: "1rem", cursor: "pointer", fontWeight: 600
    },
};