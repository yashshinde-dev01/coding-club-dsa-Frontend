
import { useEffect, useState } from "react";
import {
  getAllPhases,
  getAllQuestions,
  getRoadmapStatus,
  buildRoadmapDays,
  getQuestionByDay,
} from "../services/questionService";

export function useQuestions() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [days, setDays] = useState([]);
  const [currentDay, setCurrentDay] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const phases = getAllPhases();

  useEffect(() => {
    async function fetchQuestions() {
      try {
        setLoading(true);
        setError("");

        const [questions, roadmapStatus] = await Promise.all([
          getAllQuestions(),
          getRoadmapStatus(),
        ]);

        const roadmap = buildRoadmapDays(questions);

        setDays(roadmap);
        setCurrentDay(roadmapStatus.currentDay);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load roadmap. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchQuestions();
  }, []);

  const selected = getQuestionByDay(days, selectedDay);

  return {
    days,
    phases,
    selectedDay,
    setSelectedDay,
    selected,
    currentDay,
    loading,
    error,
  };
}
