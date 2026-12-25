
import { useEffect, useMemo, useState } from "react";
import {
  getMyProgress,
  markQuestionSolved,
  calculateProgressPercent,
} from "../services/progressService";

export function useProgress(user) {
  const [solved, setSolved] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchProgress() {
    try {
      setLoading(true);
      setError("");

      const data = await getMyProgress();

      const solvedDays = data.solvedQuestions
        .map((item) => item.questionId?.day)
        .filter((day) => Number.isInteger(day));

      setSolved([...new Set(solvedDays)]);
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

  const percent = calculateProgressPercent(solved);
  const completedDays = useMemo(() => solved.length, [solved]);

  return {
    solved,
    percent,
    completedDays,
    markSolved,
    loading,
    error,
  };
}
