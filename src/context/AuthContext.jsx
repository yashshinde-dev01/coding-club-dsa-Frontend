import { createContext, useState } from "react";
import { initialProfile } from "../utils/constants";
import { authenticateDemoUser, logoutDemoUser } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(initialProfile);
  const [authMode, setAuthMode] = useState("login");

  function submitAuth(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const username = (data.get("username") || "").trim();
    const email = (data.get("email") || "").trim();
    const password = data.get("password") || "";

    const result = authenticateDemoUser({
      authMode,
      username,
      email,
      password,
    });
    if (result.error) {
      return { ok: false, error: result.error };
    }
    setUser(result.user);
    return { ok: true };
  }

  function logout() {
    logoutDemoUser();
    setAuthMode("login");
  }

  return (
    <AuthContext.Provider
      value={{ user, setUser, authMode, setAuthMode, submitAuth, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
