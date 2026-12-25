import { useState } from "react";
import Button from "../common/Button";

export function SolveButton({ solved, onSolve, className = "" }) {
  const [loading, setLoading] = useState(false);

  async function handleSolve() {
    if (loading || solved) return;

    setLoading(true);

    try {
      await onSolve();
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      variant="primary"
      onClick={handleSolve}
      disabled={solved || loading}
      className={className}
    >
      {solved
        ? "Marked as solved ✓"
        : loading
          ? "Saving..."
          : "Mark as solved"}
    </Button>
  );
}

export default SolveButton;
