// Frontend-only placeholder. No backend requests are sent in this preview.
// See API_INTEGRATION.md for the planned endpoint contract.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export function apiPlaceholder() {
  return Promise.resolve(null)
}
