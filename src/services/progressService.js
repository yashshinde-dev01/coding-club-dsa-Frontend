import api from "./api";
import { TOTAL_DAYS } from "../utils/constants";
import { formatPercent } from "../utils/formatters";

// Fetch logged-in user's progress from backend
export async function getMyProgress() {
  const response = await api.get("/progress/my-progress");
  return response.data.data;
}

// Mark a compulsory question as solved
export async function markQuestionSolved(questionId) {
  const response = await api.post(`/progress/solve/${questionId}`);
  return response.data;
}

// Fetch logged-in user's solved optional questions
export async function getOptionalProgress() {
  const response = await api.get("/progress/optional-progress");
  return response.data.data;
}

// Calculate progress percentage
export function calculateProgressPercent(solved) {
  return formatPercent(solved.length, TOTAL_DAYS);
}
