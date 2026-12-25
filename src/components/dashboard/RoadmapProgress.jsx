import ProgressBar from "../common/ProgressBar";
import StatsCard from "./StatsCard";
import { TOTAL_DAYS } from "../../utils/constants";

export function RoadmapProgress({ solvedCount, percent }) {
  return (
    <section className="bg-white border border-[#e9edf1] rounded-[10px] p-[19px]">
      <div className="flex justify-between items-start gap-[12px]">
        <div>
          <h3 className="text-[13px] mt-0 mb-[4px] text-[#2c3949] font-bold">
            Challenge progress
          </h3>
          <p className="text-[10px] text-[#929ba6] m-0">
            Every solved problem adds up.
          </p>
        </div>
      </div>
      <div className="text-[32px] leading-none font-[750] tracking-[-1px] text-[#2d496a] mt-[20px] mb-[14px]">
        {percent}
        <small className="text-[14px] ml-[2px] text-[#718196]">%</small>
      </div>
      <ProgressBar percent={percent} size="large" />
      <div className="flex justify-between mt-[9px] text-[9px] text-[#8d97a2]">
        <span>{solvedCount} completed</span>
        <span>{TOTAL_DAYS - solvedCount} remaining</span>
      </div>
    </section>
  );
}

export function ProgressView({ solved, percent, days }) {
  const doneSet = new Set(solved);
  return (
    <>
      <div className="flex items-center justify-between gap-[22px] mb-[22px] max-[580px]:items-start max-[580px]:flex-col max-[580px]:mb-[20px]">
        <div>
          <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
            YOUR CONSISTENCY
          </span>
          <h1 className="text-[28px] max-[580px]:text-[24px] leading-[1.2] tracking-[-0.9px] mt-[8px] mb-[6px] font-[720] text-[#202d3c]">
            Progress
          </h1>
          <p className="text-[13px] text-[#7c8794] m-0 leading-[1.6]">
            Your challenge progress is based on compulsory questions only.
          </p>
        </div>
      </div>

      <section className="bg-white border border-[#e9edf1] rounded-[10px] p-[24px] max-[580px]:p-[18px] grid grid-cols-[220px_1fr] max-[580px]:grid-cols-1 items-center gap-[30px] max-[580px]:gap-[14px] mb-[14px]">
        <div>
          <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
            OVERALL COMPLETION
          </span>
          <div className="text-[44px] leading-none font-[750] tracking-[-1px] text-[#2d496a] mt-[11px] mb-[6px]">
            {percent}
            <small className="text-[14px] ml-[2px] text-[#718196]">%</small>
          </div>
          <p className="text-[10px] text-[#8d97a2] m-0">
            {solved.length} of {TOTAL_DAYS} compulsory questions completed
          </p>
        </div>
        <ProgressBar percent={percent} size="large" />
      </section>

      <section className="bg-white border border-[#e9edf1] rounded-[10px] p-[19px] mb-[14px]">
        <div className="flex justify-between items-start gap-[12px]">
          <div>
            <h3 className="text-[13px] mt-0 mb-[4px] text-[#2c3949] font-bold">
              Daily activity
            </h3>
            <p className="text-[10px] text-[#929ba6] m-0">
              One square represents one compulsory question.
            </p>
          </div>
          <span className="flex items-center gap-[6px] text-[#8b96a2] text-[9px]">
            <i className="w-[8px] h-[8px] rounded-[2px] bg-[#6f9a79]" />{" "}
            Completed
          </span>
        </div>
        <div className="grid grid-cols-10 max-[580px]:grid-cols-5 gap-[7px] max-[580px]:gap-[6px] mt-[22px] mb-[10px]">
          {days.map((day) => {
            const isDone = doneSet.has(day.day);
            return (
              <div
                key={day.day}
                className={`h-[25px] max-[580px]:h-[28px] rounded-[4px] border ${
                  isDone
                    ? "bg-[#8eae92] border-[#8eae92]"
                    : "bg-[#edf0f3] border-[#e7ebef]"
                }`}
                title={`Day ${day.day}: ${isDone ? "Completed" : "Not completed"}`}
              />
            );
          })}
        </div>
        <div className="flex justify-between text-[#9aa3ad] text-[9px]">
          <span>Day 1</span>
          <span>Day {TOTAL_DAYS}</span>
        </div>
      </section>

      <div className="grid grid-cols-3 max-[580px]:grid-cols-1 gap-[13px] max-[580px]:gap-[8px] mt-[14px] mb-[27px]">
        <StatsCard
          label="Completed"
          value={solved.length}
          note="Compulsory questions"
        />
        <StatsCard
          label="Remaining"
          value={TOTAL_DAYS - solved.length}
          note="To finish the challenge"
        />
        <StatsCard
          label="Total target"
          value={String(TOTAL_DAYS)}
          note="One per day"
        />
      </div>
    </>
  );
}

export default RoadmapProgress;
