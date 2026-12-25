import { phasesList, roadmapDays } from '../utils/constants'

// Local demo data lookups only. No backend requests are sent.
export function getAllPhases() {
  return phasesList
}

export function getAllQuestions() {
  return roadmapDays
}

export function getQuestionByDay(day) {
  return roadmapDays[day - 1]
}
