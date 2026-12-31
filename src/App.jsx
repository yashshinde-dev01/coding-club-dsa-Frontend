
import { useState } from "react";
import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { ProgressView } from "./components/dashboard/RoadmapProgress";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import DayDetails from "./pages/DayDetails";
import RevisionSheet from "./pages/RevisionSheet";
import RulebookPrizes from "./pages/RulebookPrizes";
import Profile from "./pages/Profile";
import AdminStats from "./pages/AdminStats";
import StudentManagement from "./pages/StudentManagement";
import NotFound from "./pages/NotFound";
import { useAuth } from "./hooks/useAuth";
import { useProgress } from "./hooks/useProgress";
import { useQuestions } from "./hooks/useQuestions";
import { useCoins } from "./hooks/useCoins";
import { useRevisionSheet } from "./hooks/useRevisionSheet";
import { navItems } from "./utils/constants";
import Loader from "./components/common/Loader";

function App() {
  const [page, setPage] = useState("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const {
    user,
    authMode,
    setAuthMode,
    authLoading,
    submitAuth,
    logout: clearAuth,
  } = useAuth();

  const {
    solved,
    optionalSolved,
    percent,
    completedDays,
    currentStreak,
    longestStreak,
    markSolved,
    markOptionalSolved,
    loading: progressLoading,
    error: progressError,
  } = useProgress(user);

  const { coins, refreshCoins } = useCoins(user);

  const {
    days,
    phases,
    selectedDay,
    setSelectedDay,
    currentDay,
    loading: questionsLoading,
    error: questionsError,
  } = useQuestions();

  const {
    bookmarks,
    loading: revisionSheetLoading,
    addBookmark,
    removeBookmark,
    isBookmarked,
  } = useRevisionSheet(user);

  function navigate(next) {
    setPage(next);
    setMobileNavOpen(false);
    setNotice("");
  }

  // Backend controls which roadmap days are unlocked
  function openDay(day) {
    if (day > currentDay) {
      setNotice(
        `Day ${day} is locked. It will unlock when its scheduled date arrives.`,
      );
      return;
    }

    setSelectedDay(day);
    navigate("day");
  }

  async function handleAuth(event) {
    const result = await submitAuth(event);

    if (!result.ok) {
      setNotice(result.error);
      return;
    }

    setNotice("");
    navigate("dashboard");
  }

  async function handleSolve() {
    const record = days.find((item) => item.day === selectedDay);
    const questionId = record?.compulsoryQuestion?._id;

    if (!questionId) {
      setNotice("No compulsory question found for this day.");
      return;
    }

    const result = await markSolved(questionId);

    if (result.ok) {
      setNotice("Question marked as solved successfully!");
    } else {
      setNotice(result.error);
    }
  }

  // Submit optional question and refresh coins
  async function handleOptionalSolve(questionId) {
    const result = await markOptionalSolved(questionId);

    if (!result.ok) {
      setNotice(result.error);
      return;
    }

    if (result.coinsAwarded > 0) {
      await refreshCoins();
      setNotice(`+${result.coinsAwarded} Goldie Coins!`);
    } else {
      setNotice("Optional question marked as submitted!");
    }
  }

  // Add or remove a question from the personal Revision Sheet
  async function handleToggleBookmark(questionId) {
    const result = isBookmarked(questionId)
      ? await removeBookmark(questionId)
      : await addBookmark(questionId);

    if (!result.ok) {
      setNotice(result.error);
      return;
    }

    setNotice(
      isBookmarked(questionId)
        ? "Question removed from Revision Sheet."
        : "Question added to Revision Sheet!",
    );
  }

  async function logout() {
    await clearAuth();
    navigate("auth");
  }

  // Wait until the backend checks the existing session
  if (authLoading) {
    return <Loader />;
  }

  // Show login/register when the user is not authenticated
  if (!user || page === "auth") {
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

  // Wait until the backend questions and progress are fetched
  if (questionsLoading || progressLoading) {
    return <Loader />;
  }

  // Show an error if backend data cannot be fetched
  if (questionsError || progressError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-600 font-semibold">
          {questionsError || progressError}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-lg bg-black text-white"
        >
          Retry
        </button>
      </div>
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
        coins={coins}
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
            currentDay={currentDay}
            currentStreak={currentStreak}
            longestStreak={longestStreak}
            onNavigate={navigate}
            onOpenDay={openDay}
          />
        )}

        {page === "roadmap" && (
          <Roadmap
            phases={phases}
            days={days}
            solved={solved}
            currentDay={currentDay}
            onOpenDay={openDay}
          />
        )}

        {page === "day" && (
          <DayDetails
            record={days.find((item) => item.day === selectedDay)}
            solved={solved.includes(selectedDay)}
            optionalSolved={optionalSolved}
            onBack={() => navigate("roadmap")}
            onSolve={handleSolve}
            onOptionalSolve={handleOptionalSolve}
            isBookmarked={isBookmarked}
            onToggleBookmark={handleToggleBookmark}
            bookmarkLoading={revisionSheetLoading}
          />
        )}

        {page === "revision-sheet" && (
          <RevisionSheet
            bookmarks={bookmarks}
            loading={revisionSheetLoading}
            onRemoveBookmark={handleToggleBookmark}
          />
        )}

        {page === "progress" && (
          <ProgressView solved={solved} percent={percent} days={days} />
        )}

        {page === "rulebook-prizes" && <RulebookPrizes />}

        {page === "profile" && <Profile user={user} onLogout={logout} />}

        {page === "admin-stats" && user?.role === "admin" && (
          <AdminStats />
        )}

        {page === "student-management" && user?.role === "admin" && (
          <StudentManagement />
        )}

        {![
          "dashboard",
          "roadmap",
          "day",
          "revision-sheet",
          "progress",
          "rulebook-prizes",
          "profile",
          ...(user?.role === "admin"
            ? ["admin-stats", "student-management"]
            : []),
        ].includes(page) && (
          <NotFound onGoHome={() => navigate("dashboard")} />
        )}
      </MainLayout>
    </ProtectedRoute>
  );
}

export default App;
