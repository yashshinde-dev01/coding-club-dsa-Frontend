import { useState } from "react";
import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { ProgressView } from "./components/dashboard/RoadmapProgress";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import DayDetails from "./pages/DayDetails";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import { useAuth } from "./hooks/useAuth";
import { useProgress } from "./hooks/useProgress";
import { useQuestions } from "./hooks/useQuestions";
import { navItems } from "./utils/constants";
import { isDayLocked } from "./utils/helpers";

function App() {
  const [page, setPage] = useState("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const {
    user,
    authMode,
    setAuthMode,
    submitAuth,
    logout: clearAuth,
  } = useAuth();
  const { solved, percent, completedDays, markSolved } = useProgress();
  const { days, phases, selectedDay, setSelectedDay } = useQuestions();

  function navigate(next) {
    setPage(next);
    setMobileNavOpen(false);
    setNotice("");
  }

  function openDay(day) {
    if (isDayLocked(day)) {
      setNotice(
        "This day is locked in the demo. The live backend will control the unlock date.",
      );
      return;
    }
    setSelectedDay(day);
    navigate("day");
  }

  function handleAuth(event) {
    const result = submitAuth(event);
    if (!result.ok) {
      setNotice(result.error);
      return;
    }
    setNotice("");
    navigate("dashboard");
  }

  function logout() {
    clearAuth();
    navigate("auth");
  }

  if (page === "auth") {
    return authMode === "signup" ? (
      <Register
        onSubmit={handleAuth}
        onSwitchToLogin={() => setAuthMode("login")}
        notice={notice}
      />
    ) : (
      <Login
        onSubmit={handleAuth}
        onSwitchToRegister={() => setAuthMode("signup")}
        notice={notice}
      />
    );
  }

  return (
    <ProtectedRoute isAllowed={Boolean(user)}>
      <MainLayout
        navItems={navItems}
        page={page}
        selectedDay={selectedDay}
        completedDays={completedDays}
        percent={percent}
        user={user}
        mobileNavOpen={mobileNavOpen}
        onToggleMobileNav={setMobileNavOpen}
        onCloseMobileNav={() => setMobileNavOpen(false)}
        onNavigate={navigate}
        notice={notice}
        onDismissNotice={() => setNotice("")}
      >
        {page === "dashboard" && (
          <Dashboard
            user={user}
            solved={solved}
            percent={percent}
            phases={phases}
            onNavigate={navigate}
            onOpenDay={openDay}
          />
        )}
        {page === "roadmap" && (
          <Roadmap
            phases={phases}
            days={days}
            solved={solved}
            onOpenDay={openDay}
          />
        )}
        {page === "day" && (
          <DayDetails
            day={selectedDay}
            solved={solved.includes(selectedDay)}
            onBack={() => navigate("roadmap")}
            onSolve={() => markSolved(selectedDay)}
          />
        )}
        {page === "progress" && (
          <ProgressView solved={solved} percent={percent} days={days} />
        )}
        {page === "profile" && <Profile user={user} onLogout={logout} />}
        {!["dashboard", "roadmap", "day", "progress", "profile"].includes(
          page,
        ) && <NotFound onGoHome={() => navigate("dashboard")} />}
      </MainLayout>
    </ProtectedRoute>
  );
}

export default App;
