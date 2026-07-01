import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "mysdom.session";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      /* corrupted session, ignore */
    } finally {
      setReady(true);
    }
  }, []);

  const persist = (next) => {
    setUser(next);
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const login = ({ email, orgName, role }) => {
    persist({
      name: email.split("@")[0].replace(/[._]/g, " ") || "HR User",
      email,
      orgName: orgName || "Your Organisation",
      role: role || "HR Admin",
      initiatedCases: 128,
      memberSince: "2024",
    });
  };

  const signup = ({ name, email, orgName, role }) => {
    persist({
      name: name || "New User",
      email,
      orgName: orgName || "Your Organisation",
      role: role || "HR Admin",
      initiatedCases: 0,
      memberSince: String(new Date().getFullYear()),
    });
  };

  const updateProfile = (patch) => {
    persist({ ...user, ...patch });
  };

  const logout = () => persist(null);

  const value = useMemo(
    () => ({ user, ready, isAuthenticated: !!user, login, signup, logout, updateProfile }),
    [user, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
