
import { useEffect, useMemo, useState } from "react";
import {
  getMyProgress,
  markQuestionSolved,
  getOptionalProgress,
  calculateProgressPercent,
} from "../services/progressService";

export function useProgress(user) {
  const [solved, setSolved] = useState([]);
  const [optionalSolved, setOptionalSolved] = useState([]);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchProgress() {
    try {
      setLoading(true);
      setError("");

      const [data, optionalData] = await Promise.all([
        getMyProgress(),
        getOptionalProgress(),
      ]);

      const solvedDays = data.solvedQuestions
        .map((item) => item.questionId?.day)
        .filter((day) => Number.isInteger(day));

      setSolved([...new Set(solvedDays)]);

      setOptionalSolved(
        optionalData.map((item) => String(item.questionId))
      );

      setCurrentStreak(data.currentStreak ?? 0);
      setLongestStreak(data.longestStreak ?? 0);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to fetch your progress."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!user) {
      setSolved([]);
      setOptionalSolved([]);
      setCurrentStreak(0);
      setLongestStreak(0);
      setError("");
      return;
    }

    fetchProgress();
  }, [user?.id]);

  async function markSolved(questionId) {
    try {
      setError("");

      await markQuestionSolved(questionId);

      await fetchProgress();

      return { ok: true };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to update progress.";

      setError(message);

      return { ok: false, error: message };
    }
  }

  async function markOptionalSolved(questionId) {
    try {
      setError("");

      const response = await markQuestionSolved(questionId);

      await fetchProgress();

      return {
        ok: true,
        coinsAwarded: response.coinsAwarded ?? 0,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to submit optional question.";

      setError(message);

      return { ok: false, error: message };
    }
  }

  const percent = calculateProgressPercent(solved);
  const completedDays = useMemo(() => solved.length, [solved]);

  return {
    solved,
    optionalSolved,
    percent,
    completedDays,
    currentStreak,
    longestStreak,
    markSolved,
    markOptionalSolved,
    loading,
    error,
  };
}
