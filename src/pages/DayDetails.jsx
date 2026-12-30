import SolveButton from "../components/questions/SolveButton";
import QuestionList from "../components/questions/QuestionList";
import { formatDayNumber } from "../utils/formatters";

export function DayDetails({
  record,
  solved,
  optionalSolved,
  onBack,
  onSolve,
  onOptionalSolve,
  isBookmarked,
  onToggleBookmark,
  bookmarkLoading,
}) {
  if (!record) {
    return (
      <div className="py-10 text-center">
        <p className="text-[#778392] text-sm">
          No question data found for this day.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="text-[#58789a] font-semibold text-sm mt-3"
        >
          ← Back to roadmap
        </button>
      </div>
    );
  }

  const question = record.compulsoryQuestion;

  return (
    <>
      <button
        type="button"
        className="border-0 bg-transparent text-[#58789a] text-[11px] font-[650] p-0 mb-[22px] cursor-pointer hover:text-[#294b73]"
        onClick={onBack}
      >
        ← Back to roadmap
      </button>

      <div className="flex items-center justify-between gap-[22px] mb-[22px] max-[580px]:items-start max-[580px]:flex-col max-[580px]:mb-[20px]">
        <div>
          <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
            DAY {formatDayNumber(record.day)} · {record.topic.toUpperCase()}
          </span>
          <h1 className="text-[28px] max-[580px]:text-[24px] leading-[1.2] tracking-[-0.9px] mt-[8px] mb-[6px] font-[720] text-[#202d3c]">
            {record.title}
          </h1>
          <p className="text-[13px] text-[#7c8794] m-0 leading-[1.6]">
            Complete the compulsory question to count this day towards your
            progress.
          </p>
        </div>

        <span
          className={`text-[8px] tracking-[0.8px] font-extrabold rounded-[20px] px-[8px] py-[6px] whitespace-nowrap ${
            solved
              ? "bg-[#eaf4ec] text-[#4d8057]"
              : "text-[#64805f] bg-[#edf4eb]"
          }`}
        >
          {solved ? "COMPLETED" : "AVAILABLE"}
        </span>
      </div>

      {!question ? (
        <section className="bg-white border border-[#e8edf1] rounded-[10px] p-[22px] mb-[28px]">
          <p className="text-sm text-[#778392]">
            No compulsory question is available for this day yet.
          </p>
        </section>
      ) : (
        <section className="bg-white border border-[#e8edf1] rounded-[10px] p-[22px] max-[580px]:p-[17px] mb-[28px]">
          <div className="flex justify-between gap-[12px] items-start">
            <div>
              <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
                COMPULSORY QUESTION
              </span>
              <h2 className="text-[17px] text-[#2b394b] mt-[8px] mb-0 font-bold">
                {question.title}
              </h2>
            </div>

            <span className="text-[9px] font-[750] rounded-[20px] px-[9px] py-[5px] text-[#57805f] bg-[#edf5ed]">
              {question.difficulty}
            </span>
          </div>

          <p className="text-[12px] leading-[1.65] text-[#778392] my-[15px]">
            {question.description}
          </p>

          <div className="flex gap-[8px] flex-wrap my-[18px]">
            <span className="text-[9px] text-[#6e7c8b] bg-[#f2f4f7] px-[9px] py-[6px] rounded-[5px]">
              {question.platform}
            </span>
            <span className="text-[9px] text-[#6e7c8b] bg-[#f2f4f7] px-[9px] py-[6px] rounded-[5px]">
              {question.topic}
            </span>
            <span className="text-[9px] text-[#6e7c8b] bg-[#f2f4f7] px-[9px] py-[6px] rounded-[5px]">
              Day {record.day}
            </span>
          </div>

          <div className="flex gap-[9px] max-[580px]:flex-wrap items-center pt-[16px] border-t border-[#eff1f4]">
            <a
              className="border border-[#dfe4ea] bg-white text-[#415368] rounded-[7px] px-[14px] py-[10px] text-[12px] font-[650] inline-flex items-center justify-center gap-[14px] transition-[background-color,border-color,transform] duration-150 hover:-translate-y-px hover:bg-[#f7f9fb] hover:border-[#cbd4df] max-[580px]:flex-1 no-underline"
              href={question.problemLink}
              target="_blank"
              rel="noreferrer"
            >
              Open problem ↗
            </a>

            <SolveButton
              solved={solved}
              onSolve={onSolve}
              className="max-[580px]:flex-1"
            />

            <button
              type="button"
              disabled={bookmarkLoading}
              onClick={() => onToggleBookmark(question._id)}
              className="border border-[#dfe4ea] bg-white text-[#415368] rounded-[7px] px-[14px] py-[10px] text-[11px] font-[650] cursor-pointer disabled:opacity-50"
            >
              {bookmarkLoading
                ? "Saving..."
                : isBookmarked(question._id)
                  ? "★ Saved"
                  : "☆ Save"}
            </button>
          </div>

          <p className="text-[9px] text-[#9aa3ad] mt-[14px] mb-0 leading-[1.65]">
            Your solved status will be saved through the backend integration.
          </p>
        </section>
      )}

      <QuestionList
        questions={record.optionalQuestions}
        optionalSolved={optionalSolved}
        onOptionalSolve={onOptionalSolve}
        isBookmarked={isBookmarked}
        onToggleBookmark={onToggleBookmark}
        bookmarkLoading={bookmarkLoading}
      />
    </>
  );
}

export default DayDetails;
