import { formatDayNumber } from "../../utils/formatters";

export function DayCard({ day, isDone, isUnlocked, onOpenDay }) {
  const locked = !isUnlocked;

  const stateClass = locked
    ? "bg-[#fafbfc] border-[#edf0f3] cursor-not-allowed"
    : isDone
      ? "bg-[#f7faf7] border-[#dce9dc] hover:border-[#9eb2c8] hover:bg-[#f9fbfd] cursor-pointer"
      : "bg-white border-[#e8edf1] hover:border-[#9eb2c8] hover:bg-[#f9fbfd] cursor-pointer";

  return (
    <button
      type="button"
      disabled={locked}
      className={`relative text-left border rounded-[8px] min-h-[102px] max-[580px]:min-h-[100px] px-[11px] pt-[11px] pb-[10px] max-[580px]:p-[10px] flex flex-col items-start transition-[border-color,background-color] duration-150 ${stateClass}`}
      onClick={() => onOpenDay(day.day)}
      aria-label={`Day ${day.day}${locked ? ", locked" : ""}`}
    >
      <span className="flex justify-between w-full items-center mb-[10px]">
        <span
          className={`text-[8px] font-extrabold tracking-[0.7px] ${
            isDone ? "text-[#76937b]" : "text-[#8b96a3]"
          }`}
        >
          DAY {formatDayNumber(day.day)}
        </span>

        {locked ? (
          <span
            className="inline-block relative w-[11px] h-[10px] flex-[0_0_11px] before:content-[''] before:absolute before:left-[2px] before:-top-[3px] before:w-[6px] before:h-[6px] before:border-[1.4px] before:border-[#9ba5b0] before:border-b-0 before:rounded-t-[5px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-[10px] after:h-[7px] after:bg-[#9ba5b0] after:rounded-[2px]"
            title="Locked"
            aria-label="Locked"
          />
        ) : isDone ? (
          <span className="text-[11px] text-[#6b9873] font-extrabold">
            ✓
          </span>
        ) : (
          <span
            className="inline-block relative w-[11px] h-[10px] flex-[0_0_11px] before:content-[''] before:absolute before:left-[3px] before:-top-[2px] before:w-[6px] before:h-[6px] before:border-[1.4px] before:border-[#6d89a9] before:border-b-0 before:border-r-transparent before:rounded-t-[5px] before:-rotate-[25deg] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-[10px] after:h-[7px] after:bg-[#6d89a9] after:rounded-[2px]"
            title="Unlocked"
            aria-label="Unlocked"
          />
        )}
      </span>

      <strong
        className={`text-[10px] leading-[1.35] font-[650] ${
          locked ? "text-[#9099a4]" : "text-[#354456]"
        }`}
      >
        {day.title}
      </strong>

      <small className="text-[9px] text-[#929ba6] mt-[5px]">
        {day.topic}
      </small>

      {locked && (
        <span className="text-[8px] text-[#9da6b0] mt-[5px]">
          Locked
        </span>
      )}
    </button>
  );
}

export default DayCard;
