import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { isLoggedIn, user, logout } = useAuth();
    const navigate = useNavigate();
    const [moreOpen, setMoreOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav style={s.nav}>
            <Link to="/" style={s.brand}>🎓 Vignan University</Link>
            <div style={s.links}>
                <Link to="/" style={s.link}>Home</Link>

                {/* Show BEFORE login: public info pages */}
                {!isLoggedIn && <Link to="/courses" style={s.link}>Programs</Link>}
                {!isLoggedIn && <Link to="/admissions" style={s.link}>Admissions</Link>}
                {!isLoggedIn && <Link to="/scholarships" style={s.link}>Scholarships</Link>}

                {/* Show AFTER login: student pages replace the above */}
                {isLoggedIn && <Link to="/mental-health" style={s.link}>🧠 Wellness</Link>}
                {isLoggedIn && <Link to="/counsellors" style={s.link}>🤝 Counsellors</Link>}
                {isLoggedIn && <Link to="/transportation" style={s.link}>🚌 Transport</Link>}

                {/* Always visible */}
                <Link to="/chat" style={s.botLink}>🤖 Vignan Bot</Link>

                {/* More dropdown */}
                <div style={s.dropdown}
                    onMouseEnter={() => setMoreOpen(true)}
                    onMouseLeave={() => setMoreOpen(false)}>
                    <span style={{ ...s.link, cursor: "pointer" }}>More ▾</span>
                    {moreOpen && (
                        <div style={s.dropMenu}>
                            <Link to="/academic" style={s.dropItem}>📅 Academic Guide</Link>
                            {isLoggedIn && <Link to="/courses" style={s.dropItem}>📚 Programs</Link>}
                            {isLoggedIn && <Link to="/admissions" style={s.dropItem}>📝 Admissions</Link>}
                            {isLoggedIn && <Link to="/scholarships" style={s.dropItem}>💰 Scholarships</Link>}
                            {!isLoggedIn && <Link to="/mental-health" style={s.dropItem}>🧠 Mental Health</Link>}
                            {!isLoggedIn && <Link to="/counsellors" style={s.dropItem}>🤝 Counsellors</Link>}
                        </div>
                    )}
                </div>

                {isLoggedIn ? (
                    <>
                        <Link to="/applications" style={s.link}>Applications</Link>
                        <Link to="/profile" style={s.link}>👤 {user?.name?.split(" ")[0]}</Link>
                        <button onClick={handleLogout} style={s.logoutBtn}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={s.link}>Login</Link>
                        <Link to="/register" style={s.registerBtn}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

const s = {
    nav: {
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0 1.25rem", height: "64px", background: "#1e3a5f",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)", position: "sticky", top: 0, zIndex: 100,
        overflow: "visible"
    },
    brand: { color: "#fff", fontSize: "1.1rem", fontWeight: 700, flexShrink: 0 },
    links: { display: "flex", alignItems: "center", gap: "1rem", flexWrap: "nowrap" },
    link: { color: "#cbd5e1", fontSize: "0.88rem", transition: "color 0.2s", whiteSpace: "nowrap" },
    botLink: {
        color: "#93c5fd", fontSize: "0.88rem", fontWeight: 700,
        background: "rgba(37,99,235,0.25)", padding: "5px 12px",
        borderRadius: "20px", whiteSpace: "nowrap"
    },
    dropdown: { position: "relative" },
    dropMenu: {
        position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)",
        background: "#fff", borderRadius: "10px", boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        padding: "8px", minWidth: "180px", zIndex: 200, marginTop: "8px",
        border: "1px solid #e2e8f0"
    },
    dropItem: {
        display: "block", padding: "10px 16px", color: "#1e3a5f", fontSize: "0.9rem",
        fontWeight: 600, borderRadius: "7px", transition: "background 0.15s", whiteSpace: "nowrap"
    },
    logoutBtn: {
        background: "transparent", border: "1px solid #cbd5e1",
        color: "#cbd5e1", padding: "6px 14px", borderRadius: "6px", cursor: "pointer",
        fontSize: "0.88rem"
    },
    registerBtn: {
        background: "#3b82f6", color: "#fff", padding: "6px 16px",
        borderRadius: "6px", fontSize: "0.88rem"
    },
};