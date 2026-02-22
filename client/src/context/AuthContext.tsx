import { createContext, useContext, useState, ReactNode } from "react";

interface User {
    _id: string;
    name: string;
    email: string;
    role: "ADMIN" | "CASHIER";
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    role: string | null;
    isAuthenticated: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Helper: read user from localStorage synchronously
const getStoredUser = (): User | null => {
    try {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        return null;
    }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    // Initialize SYNCHRONOUSLY from localStorage (runs during first render, not after)
    const [user, setUser] = useState<User | null>(() => getStoredUser());
    const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));

    const login = (newToken: string, newUser: User) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(newUser));
        localStorage.setItem("role", newUser.role);
        setToken(newToken);
        setUser(newUser);
        console.log(newUser.role);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        setToken(null);
        setUser(null);
        window.location.href = "/signin";
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                role: user?.role || null,
                isAuthenticated: !!token && !!user,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

export default AuthContext;
