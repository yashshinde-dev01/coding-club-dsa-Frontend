
import api from "./api";
import { phasesList, roadmapDays } from "../utils/constants";

// Fetch all questions accessible to the logged-in user
export async function getAllQuestions() {
  const response = await api.get("/questions/allquestions");
  return response.data.questions;
}
// Fetch current roadmap unlocking status from backend
export async function getRoadmapStatus() {
  const response = await api.get("/questions/roadmap-status");
  return response.data;
}

// Keep the existing roadmap phases
export function getAllPhases() {
  return phasesList;
}

// Build the existing frontend day structure using backend questions
export function buildRoadmapDays(questions) {
  return roadmapDays.map((roadmapDay) => {
    const dayQuestions = questions.filter(
      (question) => question.day === roadmapDay.day
    );

    return {
      ...roadmapDay,
      compulsoryQuestion:
        dayQuestions.find(
          (question) => question.questionType === "compulsory"
        ) || null,
      optionalQuestions: dayQuestions.filter(
        (question) => question.questionType === "optional"
      ),
    };
  });
}

// Get questions for a particular day
export function getQuestionByDay(days, day) {
  return days.find((item) => item.day === day);
}
