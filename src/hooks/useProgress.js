import { useMemo, useState } from "react";
import {
  addSolvedDay,
  calculateProgressPercent,
  getInitialSolved,
} from "../services/progressService";

export function useProgress() {
  const [solved, setSolved] = useState(getInitialSolved);

  const percent = calculateProgressPercent(solved);
  const completedDays = useMemo(() => solved.length, [solved]);

  function markSolved(day) {
    setSolved((old) => addSolvedDay(old, day));
  }

  return { solved, percent, completedDays, markSolved };
}
