import { formatDayNumber } from "../../utils/formatters";

export function TopicHeader({ phase, phaseIndex }) {
  return (
    <div className="flex items-center gap-[12px] mb-[17px]">
      <div className="w-[32px] h-[32px] bg-[#f0f3f6] rounded-[7px] grid place-items-center text-[#718198] text-[10px] font-[750]">
        {formatDayNumber(phaseIndex + 1)}
      </div>
      <div>
        <h2 className="text-[13px] mt-0 mb-[3px] text-[#344255] font-bold">
          {phase.name}
        </h2>
        <p className="text-[10px] text-[#929ba6] m-0">{phase.description}</p>
      </div>
      <span className="ml-auto text-[8px] max-[580px]:text-[7px] tracking-[0.8px] text-[#929ba6] font-[750]">
        DAYS {phase.range[0]}–{phase.range[1]}
      </span>
    </div>
  );
}

export default TopicHeader;
