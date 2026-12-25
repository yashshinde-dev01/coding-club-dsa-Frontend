import TopicHeader from "../components/roadmap/TopicHeader";
import DayGrid from "../components/roadmap/DayGrid";
import { TOTAL_DAYS } from "../utils/constants";
import { getDaysInPhase } from "../utils/helpers";

export function Roadmap({
  phases,
  days,
  solved,
  currentDay,
  onOpenDay,
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-[22px] mb-[22px] max-[580px]:items-start max-[580px]:flex-col max-[580px]:mb-[20px]">
        <div>
          <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
            THE LEARNING PATH
          </span>
          <h1 className="text-[28px] max-[580px]:text-[24px] leading-[1.2] tracking-[-0.9px] mt-[8px] mb-[6px] font-[720] text-[#202d3c]">
            50-Day Roadmap
          </h1>
          <p className="text-[13px] text-[#7c8794] m-0 leading-[1.6]">
            Work through each day in order. Locked days open when the challenge
            schedule allows.
          </p>
        </div>

        <div className="border-l border-[#e4e8ed] pl-[20px] min-w-[85px] max-[580px]:self-start max-[580px]:border-l-0 max-[580px]:border-t max-[580px]:border-[#e4e8ed] max-[580px]:pt-[10px] max-[580px]:pl-0 max-[580px]:w-full">
          <strong className="text-[23px] text-[#304c6d] block tracking-[-0.7px]">
            {solved.length}
            <span className="text-[13px] text-[#8e99a5] font-medium">
              /{TOTAL_DAYS}
            </span>
          </strong>
          <small className="text-[9px] text-[#929ba6]">completed</small>
        </div>
      </div>

      <div className="flex gap-[19px] max-[580px]:gap-[12px] max-[580px]:flex-wrap items-center mb-[20px] px-[14px] py-[12px] bg-white border border-[#e9edf1] rounded-[8px]">
        <span className="flex items-center gap-[7px] text-[10px] text-[#7c8794]">
          <i className="w-[7px] h-[7px] rounded-full bg-[#6f9a79]" /> Completed
        </span>

        <span className="flex items-center gap-[7px] text-[10px] text-[#7c8794]">
          <i className="w-[7px] h-[7px] rounded-full bg-[#6486ad]" /> Available
        </span>

        <span className="flex items-center gap-[7px] text-[10px] text-[#7c8794]">
          <i className="inline-block relative w-[11px] h-[10px] flex-[0_0_11px] mr-0 not-italic text-[#9ba5b0] text-[12px] before:content-[''] before:absolute before:left-[2px] before:-top-[3px] before:w-[6px] before:h-[6px] before:border-[1.4px] before:border-[#9ba5b0] before:border-b-0 before:rounded-t-[5px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-[10px] after:h-[7px] after:bg-[#9ba5b0] after:rounded-[2px]" />{" "}
          Locked
        </span>
      </div>

      <div>
        {phases.map((phase, phaseIndex) => (
          <section
            className="bg-white border border-[#e9edf1] rounded-[10px] p-[19px] max-[580px]:p-[14px] mb-[13px]"
            key={phase.name}
          >
            <TopicHeader phase={phase} phaseIndex={phaseIndex} />

            <DayGrid
              days={getDaysInPhase(days, phase)}
              solved={solved}
              currentDay={currentDay}
              onOpenDay={onOpenDay}
            />
          </section>
        ))}
      </div>
    </>
  );
}

export default Roadmap;
