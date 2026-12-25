import { validateAuthCredentials } from '../utils/helpers'

// Demo auth service only. No account data is sent to a server.
export function authenticateDemoUser({ authMode, username, email, password }) {
  return validateAuthCredentials({ authMode, username, email, password })
}

export function logoutDemoUser() {
  return true
}
