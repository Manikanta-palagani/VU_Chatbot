import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
    });
    const [token, setToken] = useState(() => localStorage.getItem("token") || "");

    // Keep token in sync if localStorage is changed from outside (e.g., another tab)
    useEffect(() => {
        const onStorage = () => {
            setToken(localStorage.getItem("token") || "");
            try { setUser(JSON.parse(localStorage.getItem("user"))); } catch { setUser(null); }
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const login = useCallback((tok, userData) => {
        localStorage.setItem("token", tok);
        localStorage.setItem("user", JSON.stringify(userData));
        setToken(tok);
        setUser(userData);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken("");
        setUser(null);
    }, []);

    // isLoggedIn is derived from token state — always accurate after login/logout
    const isLoggedIn = Boolean(token);

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isLoggedIn }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);