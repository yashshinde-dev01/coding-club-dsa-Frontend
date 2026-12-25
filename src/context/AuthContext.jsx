
import { createContext, useEffect, useState } from "react";
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authLoading, setAuthLoading] = useState(true);

  // Restore existing login session when the app starts
  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await getCurrentUser();
        setUser(response.user);
      } catch (error) {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    }

    checkAuth();
  }, []);

  async function submitAuth(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const username = (data.get("username") || "").trim();
    const email = (data.get("email") || "").trim();
    const password = data.get("password") || "";

    try {
      let response;

      if (authMode === "signup") {
        response = await registerUser({
          username,
          email,
          password,
        });
      } else {
        response = await loginUser({
          identifier: email,
          password,
        });
      }

      setUser(response.user);
      return { ok: true };
    } catch (error) {
      const message =
        error.response?.data?.errors?.[0]?.message ||
        error.response?.data?.message ||
        "Something went wrong. Please try again.";

      return { ok: false, error: message };
    }
  }

  async function logout() {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setUser(null);
      setAuthMode("login");
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        authMode,
        setAuthMode,
        authLoading,
        submitAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
