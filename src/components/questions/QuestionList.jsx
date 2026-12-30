import QuestionCard from "./QuestionCard";

export function QuestionList({
  questions = [],
  optionalSolved = [],
  onOptionalSolve,
  isBookmarked,
  onToggleBookmark,
  bookmarkLoading,
}) {
  return (
    <section>
      <div className="flex items-end max-[580px]:items-start justify-between mb-[13px] gap-[15px]">
        <div>
          <h2 className="text-[16px] tracking-[-0.3px] mt-0 mb-[4px] text-[#293646] font-bold">
            Optional practice
          </h2>
          <p className="text-[11px] text-[#8993a0] m-0">
            Extra practice is useful, but it does not count towards the 50-day
            completion total.
          </p>
        </div>
        <span className="text-[8px] tracking-[0.8px] font-[750] text-[#8994a1]">
          {questions.length} EXTRA
        </span>
      </div>

      <div className="grid gap-[10px]">
        {questions.map((question) => (
          <QuestionCard
            key={question._id}
            question={question}
            submitted={optionalSolved.includes(String(question._id))}
            onSubmit={() => onOptionalSolve(question._id)}
            bookmarked={isBookmarked(question._id)}
            onToggleBookmark={onToggleBookmark}
            bookmarkLoading={bookmarkLoading}
          />
        ))}
      </div>
    </section>
  );
}

export default QuestionList;
