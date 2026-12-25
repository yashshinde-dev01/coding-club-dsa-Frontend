export function QuestionCard({ question }) {
  return (
    <div className="bg-white border border-[#e9edf1] rounded-[9px] px-[18px] py-[17px] flex justify-between items-center gap-[15px] max-[580px]:items-start max-[580px]:flex-col">
      <div>
        <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
          OPTIONAL · {question.difficulty.toUpperCase()}
        </span>
        <h3 className="text-[12px] text-[#354456] mt-[7px] mb-[5px] font-bold">
          {question.title}
        </h3>
        <p className="text-[10px] text-[#8b96a2] m-0">{question.description}</p>
      </div>
      <a
        href={question.problemLink}
        target="_blank"
        rel="noreferrer"
        className="text-[10px] font-bold text-[#4a6e96] whitespace-nowrap no-underline"
      >
        Practice ↗
      </a>
    </div>
  );
}

export default QuestionCard;
