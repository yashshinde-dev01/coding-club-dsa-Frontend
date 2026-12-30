import { useState } from "react";

export function QuestionCard({
  question,
  submitted = false,
  onSubmit,
  bookmarked = false,
  onToggleBookmark,
  bookmarkLoading = false,
}) {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(checked) {
    if (!checked || submitted || submitting) return;

    setSubmitting(true);

    try {
      await onSubmit();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white border border-[#e9edf1] rounded-[9px] px-[18px] py-[17px] flex justify-between items-center gap-[15px] max-[580px]:items-start max-[580px]:flex-col">
      <div>
        <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
          OPTIONAL · {question.difficulty.toUpperCase()}
        </span>

        <h3 className="text-[12px] text-[#354456] mt-[7px] mb-[5px] font-bold">
          {question.title}
        </h3>

        <p className="text-[10px] text-[#8b96a2] m-0">
          {question.description}
        </p>
      </div>

      <div className="flex items-center gap-[15px]">
        <label className="flex items-center gap-[6px] text-[10px] font-semibold text-[#647386] whitespace-nowrap cursor-pointer">
          <input
            type="checkbox"
            checked={submitted}
            disabled={submitted || submitting}
            onChange={(e) => handleSubmit(e.target.checked)}
            className="accent-[#4d8057] cursor-pointer"
          />

          {submitting
            ? "Submitting..."
            : submitted
              ? "Submitted"
              : "Mark submitted"}
        </label>

        <button
          type="button"
          disabled={bookmarkLoading || !onToggleBookmark}
          onClick={() => onToggleBookmark(question._id)}
          className="border-0 bg-transparent text-[10px] font-semibold text-[#647386] whitespace-nowrap cursor-pointer disabled:opacity-50"
        >
          {bookmarkLoading
            ? "Saving..."
            : bookmarked
              ? "★ Saved"
              : "☆ Save"}
        </button>

        <a
          href={question.problemLink}
          target="_blank"
          rel="noreferrer"
          className="text-[10px] font-bold text-[#4a6e96] whitespace-nowrap no-underline"
        >
          Practice ↗
        </a>
      </div>
    </div>
  );
}

export default QuestionCard;
