import Button from "../common/Button";

export function SolveButton({ solved, onSolve, className = "" }) {
  return (
    <Button
      variant="primary"
      onClick={onSolve}
      disabled={solved}
      className={className}
    >
      {solved ? "Marked as solved ✓" : "Mark as solved"}
    </Button>
  );
}

export default SolveButton;
