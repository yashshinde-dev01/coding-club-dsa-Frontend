import { useState } from "react";
import {
  getAllPhases,
  getAllQuestions,
  getQuestionByDay,
} from "../services/questionService";

export function useQuestions() {
  const [selectedDay, setSelectedDay] = useState(1);
  const days = getAllQuestions();
  const phases = getAllPhases();
  const selected = getQuestionByDay(selectedDay);

  return {
    days,
    phases,
    selectedDay,
    setSelectedDay,
    selected,
    getQuestionByDay,
  };
}
