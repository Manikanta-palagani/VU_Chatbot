import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Hi! I'm the Vignan University assistant. How can I help you today?" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const { isLoggedIn } = useAuth();
    const bottomRef = useRef();

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser doesn't support voice input. Try Chrome.");
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.lang = "en-IN";
        recognition.interimResults = false;
        recognition.onstart = () => setListening(true);
        recognition.onresult = (e) => {
            setInput(e.results[0][0].transcript);
            setListening(false);
        };
        recognition.onerror = () => setListening(false);
        recognition.onend = () => setListening(false);
        recognition.start();
    };

    const speak = (text) => {
        const clean = text.replace(/<[^>]*>/g, "").replace(/\*+/g, "");
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = "en-IN";
        utterance.rate = 1;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    };

    const send = async () => {
        if (!input.trim() || loading) return;
        const userMsg = { role: "user", content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            const history = messages.map(m => ({ role: m.role, content: m.content }));
            const { data } = await api.post("/chat", { message: input, history });
            const assistantMsg = { role: "assistant", content: data.response, mode: data.mode };
            setMessages(prev => [...prev, assistantMsg]);
            speak(data.response);
        } catch {
            setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I'm having trouble connecting. Please try again." }]);
        } finally { setLoading(false); }
    };

    const styles = {
        bubble: {
            position: "fixed", bottom: "2rem", right: "2rem", width: "56px", height: "56px",
            borderRadius: "50%", background: "#1e3a5f", color: "#fff", fontSize: "1.4rem",
            border: "none", cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,0.2)", zIndex: 1000
        },
        window: {
            position: "fixed", bottom: "6rem", right: "2rem", width: "360px",
            background: "#fff", borderRadius: "16px", boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            zIndex: 1000, display: "flex", flexDirection: "column", overflow: "hidden",
            maxHeight: "520px"
        },
        header: {
            background: "#1e3a5f", color: "#fff", padding: "1rem 1.25rem",
            display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 700
        },
        closeBtn: { background: "transparent", border: "none", color: "#fff", fontSize: "1rem", cursor: "pointer" },
        guestBanner: {
            background: "#fffbeb", color: "#92400e", padding: "8px 14px",
            fontSize: "0.8rem", borderBottom: "1px solid #fde68a"
        },
        messages: {
            flex: 1, overflowY: "auto", padding: "1rem", display: "flex",
            flexDirection: "column", gap: "0.75rem"
        },
        userMsg: {
            background: "#1e3a5f", color: "#fff", padding: "10px 14px",
            borderRadius: "12px 12px 4px 12px", alignSelf: "flex-end",
            maxWidth: "80%", fontSize: "0.9rem", lineHeight: 1.5
        },
        botMsg: {
            background: "#f1f5f9", color: "#1e293b", padding: "10px 14px",
            borderRadius: "12px 12px 12px 4px", alignSelf: "flex-start",
            maxWidth: "85%", fontSize: "0.9rem", lineHeight: 1.5
        },
        inputRow: { display: "flex", padding: "0.75rem", borderTop: "1px solid #f1f5f9", gap: "0.5rem" },
        input: {
            flex: 1, padding: "10px 14px", border: "1px solid #e2e8f0",
            borderRadius: "8px", fontSize: "0.9rem", outline: "none"
        },
        micBtn: {
            background: listening ? "#fee2e2" : "#f1f5f9", border: "none",
            padding: "10px 12px", borderRadius: "8px", cursor: "pointer", fontSize: "1rem"
        },
        sendBtn: {
            background: "#1e3a5f", color: "#fff", border: "none", padding: "10px 14px",
            borderRadius: "8px", cursor: "pointer", fontSize: "1rem"
        },
    };

    return (
        <>
            <button style={styles.bubble} onClick={() => setOpen(!open)}>
                {open ? "✕" : "💬"}
            </button>

            {open && (
                <div style={styles.window}>
                    <div style={styles.header}>
                        <span>🎓 Vignan Assistant</span>
                        <button style={styles.closeBtn} onClick={() => setOpen(false)}>✕</button>
                    </div>

                    {!isLoggedIn && (
                        <div style={styles.guestBanner}>
                            💡 Login for personalised support and full counselling details.
                        </div>
                    )}

                    <div style={styles.messages}>
                        {messages.map((m, i) => (
                            <div key={i} style={m.role === "user" ? styles.userMsg : styles.botMsg}>
                                {m.role === "assistant"
                                    ? <span dangerouslySetInnerHTML={{
                                        __html: m.content
                                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                            .replace(/\*(.*?)\*/g, '• $1')
                                            .replace(/\n/g, '<br/>')
                                    }} />
                                    : m.content
                                }
                            </div>
                        ))}
                        {loading && <div style={styles.botMsg}>typing...</div>}
                        <div ref={bottomRef} />
                    </div>

                    <div style={styles.inputRow}>
                        <input style={styles.input} placeholder="Ask anything or use mic..."
                            value={input} onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && send()} />
                        <button style={styles.micBtn} onClick={startListening}>
                            {listening ? "🔴" : "🎤"}
                        </button>
                        <button style={styles.sendBtn} onClick={send}>➤</button>
                    </div>
                </div>
            )}
        </>
    );
}