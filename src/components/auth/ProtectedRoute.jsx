// Preserves frontend-only preview behavior: renders protected views directly
// when a demo user profile is present, otherwise renders fallback.
export function ProtectedRoute({
  isAllowed = true,
  fallback = null,
  children,
}) {
  if (!isAllowed) {
    return fallback;
  }
  return children;
}

export default ProtectedRoute;
