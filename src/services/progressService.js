import { demoSolved, TOTAL_DAYS } from '../utils/constants'
import { formatPercent } from '../utils/formatters'

// Local demo progress helpers only. No progress is sent to a server.
export function getInitialSolved() {
  return demoSolved
}

export function calculateProgressPercent(solved) {
  return formatPercent(solved.length, TOTAL_DAYS)
}

export function addSolvedDay(currentSolved, day) {
  return currentSolved.includes(day) ? currentSolved : [...currentSolved, day]
}
