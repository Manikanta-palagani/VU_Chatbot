import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

// ─── Themes ──────────────────────────────────────────────────────────────────
const THEMES = {
    default: {
        name: "🎓 Vignan Blue",
        bg: "#ece5dd",
        wallpaper: "radial-gradient(circle at 20% 50%, #dce8f5 0%, #ece5dd 60%)",
        sidebar: "#1e3a5f",
        sidebarText: "#fff",
        header: "#1e3a5f",
        headerText: "#fff",
        userBubble: "#1e3a5f",
        userText: "#fff",
        botBubble: "#ffffff",
        botText: "#111827",
        inputBg: "#fff",
        inputBorder: "#d1d5db",
        sendBtn: "#1e3a5f",
        sendBtnText: "#fff",
        accent: "#2563eb",
        timestamp: "#6b7280",
    },
    whatsapp: {
        name: "🟢 WhatsApp",
        bg: "#e5ddd5",
        wallpaper: "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c8b8a2' fill-opacity='0.15'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40zm0-40h2l-2 2V0zm0 4l4-4h2l-6 6V4zm0 4l8-8h2L40 10V8zm0 4L52 0h2L40 14v-2zm0 4L56 0h2L40 18v-2zm0 4L60 0h2L40 22v-2zm0 4L64 0h2L40 26v-2zm0 4L68 0h2L40 30v-2zm0 4L72 0h2L40 34v-2zm0 4L76 0h2L40 38v-2zm0 4L80 0v2L42 40h-2zm4 0L80 4v2L46 40h-2zm4 0L80 8v2L50 40h-2zm4 0l28-28v2L54 40h-2zm4 0l24-24v2L58 40h-2zm4 0l20-20v2L62 40h-2zm4 0l16-16v2L66 40h-2zm4 0l12-12v2L70 40h-2zm4 0l8-8v2l-6 6h-2zm4 0l4-4v2l-2 2h-2z'/%3E%3C/g%3E%3C/svg%3E\")",
        sidebar: "#075e54",
        sidebarText: "#fff",
        header: "#075e54",
        headerText: "#fff",
        userBubble: "#dcf8c6",
        userText: "#111827",
        botBubble: "#ffffff",
        botText: "#111827",
        inputBg: "#fff",
        inputBorder: "#d1d5db",
        sendBtn: "#25d366",
        sendBtnText: "#fff",
        accent: "#25d366",
        timestamp: "#6b7280",
    },
    dark: {
        name: "🌙 Dark Mode",
        bg: "#0d1117",
        wallpaper: "linear-gradient(135deg, #0d1117 0%, #161b22 100%)",
        sidebar: "#161b22",
        sidebarText: "#c9d1d9",
        header: "#21262d",
        headerText: "#f0f6fc",
        userBubble: "#238636",
        userText: "#fff",
        botBubble: "#21262d",
        botText: "#c9d1d9",
        inputBg: "#161b22",
        inputBorder: "#30363d",
        sendBtn: "#238636",
        sendBtnText: "#fff",
        accent: "#58a6ff",
        timestamp: "#8b949e",
    },
    ocean: {
        name: "🌊 Ocean",
        bg: "#e8f4f8",
        wallpaper: "linear-gradient(160deg, #a8d8ea 0%, #e8f4f8 50%, #d4e9f7 100%)",
        sidebar: "#0077b6",
        sidebarText: "#fff",
        header: "#0077b6",
        headerText: "#fff",
        userBubble: "#0096c7",
        userText: "#fff",
        botBubble: "#ffffff",
        botText: "#023e8a",
        inputBg: "#fff",
        inputBorder: "#90e0ef",
        sendBtn: "#0096c7",
        sendBtnText: "#fff",
        accent: "#48cae4",
        timestamp: "#6b7280",
    },
    sunset: {
        name: "🌅 Sunset",
        bg: "#fdf0e8",
        wallpaper: "linear-gradient(160deg, #ffecd2 0%, #fcb69f 50%, #fdf0e8 100%)",
        sidebar: "#c0392b",
        sidebarText: "#fff",
        header: "#e74c3c",
        headerText: "#fff",
        userBubble: "#e74c3c",
        userText: "#fff",
        botBubble: "#fff8f5",
        botText: "#7f1d1d",
        inputBg: "#fff",
        inputBorder: "#fca5a5",
        sendBtn: "#e74c3c",
        sendBtnText: "#fff",
        accent: "#f97316",
        timestamp: "#9ca3af",
    },
};

const QUICK_ACTIONS = [
    { label: "🎓 Admissions", msg: "How do I apply for admission to Vignan University?" },
    { label: "💰 Scholarships", msg: "What scholarships are available?" },
    { label: "📅 Calendar", msg: "Explain the academic calendar and module system." },
    { label: "🧠 Mental Health", msg: "What mental health support is available?" },
    { label: "🚌 Transport", msg: "What are the bus routes and transportation services?" },
    { label: "📚 Courses", msg: "What courses does Vignan University offer?" },
];

export default function ChatPage() {
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Hello! 👋 I'm the **Vignan University AI Assistant**.\n\nI can help you with *admissions*, *scholarships*, *courses*, *mental health support*, and more!\n\nHow can I assist you today?", time: now() }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const [themeKey, setThemeKey] = useState("default");
    const [showThemes, setShowThemes] = useState(false);
    const [showInfo, setShowInfo] = useState(false);
    const { isLoggedIn, user } = useAuth();
    const bottomRef = useRef();
    const inputRef = useRef();
    const t = THEMES[themeKey];

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    function now() {
        return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    }

    const startListening = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { alert("Voice input not supported. Try Chrome."); return; }
        const rec = new SR();
        rec.lang = "en-IN";
        rec.interimResults = false;
        rec.onstart = () => setListening(true);
        rec.onresult = (e) => { setInput(e.results[0][0].transcript); setListening(false); };
        rec.onerror = () => setListening(false);
        rec.onend = () => setListening(false);
        rec.start();
    };

    const speak = (text) => {
        const clean = text.replace(/<[^>]*>/g, "").replace(/\*+/g, "");
        const utt = new SpeechSynthesisUtterance(clean);
        utt.lang = "en-IN"; utt.rate = 1;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utt);
    };

    const send = async (overrideText) => {
        const msg = overrideText || input;
        if (!msg.trim() || loading) return;
        const userMsg = { role: "user", content: msg, time: now() };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);
        inputRef.current?.focus();
        try {
            const history = messages.map(m => ({ role: m.role, content: m.content }));
            const { data } = await api.post("/chat", { message: msg, history });
            const botMsg = { role: "assistant", content: data.response, mode: data.mode, time: now() };
            setMessages(prev => [...prev, botMsg]);
            speak(data.response);
        } catch {
            setMessages(prev => [...prev, {
                role: "assistant",
                content: "Sorry, I'm having trouble connecting. Please try again. 🔌",
                time: now()
            }]);
        } finally { setLoading(false); }
    };

    const formatContent = (text) =>
        text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '• $1')
            .replace(/\n/g, '<br/>');

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", fontFamily: "'Segoe UI', sans-serif" }}>

            {/* ── Chat Header ── */}
            <div style={{
                background: t.header, color: t.headerText,
                padding: "0.75rem 1.5rem", display: "flex", alignItems: "center",
                justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", zIndex: 10
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{
                        width: 42, height: 42, borderRadius: "50%",
                        background: "rgba(255,255,255,0.2)", display: "flex",
                        alignItems: "center", justifyContent: "center", fontSize: "1.3rem"
                    }}>🎓</div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: "1rem" }}>Vignan AI Assistant</div>
                        <div style={{ fontSize: "0.75rem", opacity: 0.85, display: "flex", alignItems: "center", gap: 5 }}>
                            <span style={{ width: 8, height: 8, background: "#4ade80", borderRadius: "50%", display: "inline-block" }} />
                            Online · Always here to help
                        </div>
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    {/* Info button */}
                    <div style={{ position: "relative" }}>
                        <button onClick={() => setShowInfo(p => !p)} style={btnStyle(t)} title="About">ℹ️</button>
                        {showInfo && (
                            <div style={popupStyle}>
                                <strong>About Vignan AI</strong>
                                <p style={{ margin: "8px 0 0", fontSize: "0.85rem", color: "#475569" }}>
                                    Powered by AI to help you navigate Vignan University's admissions, academics, scholarships, mental health resources, and more.
                                </p>
                                {!isLoggedIn && <p style={{ margin: "8px 0 0", fontSize: "0.8rem", color: "#92400e", background: "#fffbeb", padding: "6px 10px", borderRadius: 6 }}>💡 Login for personalised support</p>}
                                {isLoggedIn && <p style={{ margin: "8px 0 0", fontSize: "0.8rem", color: "#166534", background: "#f0fdf4", padding: "6px 10px", borderRadius: 6 }}>👋 Logged in as {user?.name}</p>}
                            </div>
                        )}
                    </div>

                    {/* Theme picker */}
                    <div style={{ position: "relative" }}>
                        <button onClick={() => setShowThemes(p => !p)} style={btnStyle(t)} title="Change theme">🎨</button>
                        {showThemes && (
                            <div style={{ ...popupStyle, width: 200 }}>
                                <strong style={{ fontSize: "0.85rem", color: "#374151" }}>Choose Theme</strong>
                                <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
                                    {Object.entries(THEMES).map(([key, th]) => (
                                        <button key={key} onClick={() => { setThemeKey(key); setShowThemes(false); }}
                                            style={{
                                                padding: "8px 12px", borderRadius: 8, border: "none", cursor: "pointer",
                                                background: themeKey === key ? t.accent : "#f1f5f9",
                                                color: themeKey === key ? "#fff" : "#374151",
                                                fontWeight: themeKey === key ? 700 : 400,
                                                fontSize: "0.85rem", textAlign: "left", transition: "all 0.15s"
                                            }}>
                                            {th.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Messages Area ── */}
            <div style={{
                flex: 1, overflowY: "auto", padding: "1.25rem 1rem",
                background: t.wallpaper, backgroundSize: "cover",
                display: "flex", flexDirection: "column", gap: "0.5rem"
            }}
                onClick={() => { setShowThemes(false); setShowInfo(false); }}>

                {/* Date stamp */}
                <div style={{ textAlign: "center", margin: "0.5rem 0" }}>
                    <span style={{ background: "rgba(0,0,0,0.12)", color: "#374151", fontSize: "0.72rem", padding: "3px 12px", borderRadius: 20 }}>
                        Today
                    </span>
                </div>

                {messages.map((m, i) => (
                    <div key={i} style={{
                        display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                        animation: "fadeUp 0.25s ease forwards"
                    }}>
                        {m.role === "assistant" && (
                            <div style={{ width: 32, height: 32, borderRadius: "50%", background: t.header, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem", marginRight: 8, flexShrink: 0, alignSelf: "flex-end" }}>🎓</div>
                        )}
                        <div style={{
                            maxWidth: "68%",
                            background: m.role === "user" ? t.userBubble : t.botBubble,
                            color: m.role === "user" ? t.userText : t.botText,
                            padding: "8px 12px 6px",
                            borderRadius: m.role === "user" ? "12px 12px 4px 12px" : "12px 12px 12px 4px",
                            boxShadow: "0 1px 2px rgba(0,0,0,0.12)",
                            fontSize: "0.9rem", lineHeight: 1.6,
                            position: "relative"
                        }}>
                            {m.role === "assistant"
                                ? <span dangerouslySetInnerHTML={{ __html: formatContent(m.content) }} />
                                : m.content
                            }
                            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 4, marginTop: 4 }}>
                                <span style={{ fontSize: "0.68rem", color: m.role === "user" ? "rgba(255,255,255,0.7)" : t.timestamp }}>{m.time}</span>
                                {m.role === "user" && <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.7)" }}>✓✓</span>}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Typing indicator */}
                {loading && (
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
                        <div style={{ width: 32, height: 32, borderRadius: "50%", background: t.header, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem" }}>🎓</div>
                        <div style={{ background: t.botBubble, padding: "12px 16px", borderRadius: "12px 12px 12px 4px", boxShadow: "0 1px 2px rgba(0,0,0,0.12)" }}>
                            <div style={{ display: "flex", gap: 4 }}>
                                {[0, 0.2, 0.4].map((delay, idx) => (
                                    <div key={idx} style={{ width: 8, height: 8, borderRadius: "50%", background: t.accent, animation: `bounce 1.2s ${delay}s infinite` }} />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* ── Quick Actions ── */}
            {messages.length === 1 && !loading && (
                <div style={{ background: t.inputBg, padding: "0.6rem 1rem", borderTop: `1px solid ${t.inputBorder}`, display: "flex", gap: "0.5rem", overflowX: "auto", flexShrink: 0 }}>
                    {QUICK_ACTIONS.map((qa, i) => (
                        <button key={i} onClick={() => send(qa.msg)} style={{
                            background: t.header, color: t.headerText, border: "none",
                            padding: "6px 14px", borderRadius: 20, fontSize: "0.78rem",
                            cursor: "pointer", whiteSpace: "nowrap", fontWeight: 600,
                            opacity: 0.85, transition: "opacity 0.15s"
                        }}>
                            {qa.label}
                        </button>
                    ))}
                </div>
            )}

            {/* ── Input Bar ── */}
            <div style={{
                background: themeKey === "dark" ? "#161b22" : "#f0f2f5",
                padding: "0.75rem 1rem", display: "flex", alignItems: "center", gap: "0.6rem",
                borderTop: `1px solid ${t.inputBorder}`, flexShrink: 0
            }}>
                <div style={{ flex: 1, display: "flex", alignItems: "center", background: t.inputBg, borderRadius: 24, padding: "0 1rem", border: `1px solid ${t.inputBorder}`, gap: 8 }}>
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
                        placeholder="Type a message..."
                        style={{
                            flex: 1, background: "transparent", border: "none", outline: "none",
                            padding: "10px 0", fontSize: "0.92rem", color: themeKey === "dark" ? t.botText : "#111827"
                        }}
                    />
                    <button onClick={startListening} title="Voice input" style={{
                        background: listening ? "#fee2e2" : "transparent", border: "none",
                        cursor: "pointer", fontSize: "1.1rem", padding: "4px 6px", borderRadius: "50%",
                        transition: "background 0.2s"
                    }}>
                        {listening ? "🔴" : "🎤"}
                    </button>
                </div>

                <button onClick={() => send()} disabled={!input.trim() || loading} style={{
                    width: 46, height: 46, borderRadius: "50%",
                    background: (input.trim() && !loading) ? t.sendBtn : "#d1d5db",
                    border: "none", cursor: (input.trim() && !loading) ? "pointer" : "not-allowed",
                    fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "background 0.2s", boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}>
                    ➤
                </button>
            </div>

            {/* ── Animations ── */}
            <style>{`
                @keyframes bounce {
                    0%, 60%, 100% { transform: translateY(0); }
                    30% { transform: translateY(-6px); }
                }
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}

function btnStyle(t) {
    return {
        background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 8,
        color: t.headerText, cursor: "pointer", padding: "6px 10px", fontSize: "1rem",
        transition: "background 0.15s"
    };
}

const popupStyle = {
    position: "absolute", top: "110%", right: 0, background: "#fff",
    borderRadius: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.18)", padding: "12px 14px",
    minWidth: 220, zIndex: 300, border: "1px solid #e2e8f0"
};
