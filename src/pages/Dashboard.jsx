import Button from "../components/common/Button";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsCard from "../components/dashboard/StatsCard";
import StreakCard from "../components/dashboard/StreakCard";
import RoadmapProgress from "../components/dashboard/RoadmapProgress";
import { TOTAL_DAYS } from "../utils/constants";
import { getNextDay } from "../utils/helpers";

export function Dashboard({
  user,
  solved,
  percent,
  phases,
  currentDay,
  currentStreak,
  longestStreak,
  onNavigate,
  onOpenDay,
}) {
  const nextDay = getNextDay(solved, currentDay);

  // Find the current roadmap phase using backend day status
  const currentPhase = phases.find(
    (phase) =>
      currentDay >= phase.range[0] &&
      currentDay <= phase.range[1]
  );

  return (
    <>
      <WelcomeCard
        user={user}
        solvedCount={solved.length}
        nextDay={nextDay}
        onNavigate={onNavigate}
        onOpenDay={onOpenDay}
      />

      <div className="flex items-end max-[580px]:items-start justify-between mb-[14px] gap-[15px]">
        <div>
          <h2 className="text-[16px] tracking-[-0.3px] mt-0 mb-[4px] text-[#293646] font-bold">
            Your overview
          </h2>
          <p className="text-[11px] text-[#8993a0] m-0">
            A quick look at your challenge so far.
          </p>
        </div>
        <Button variant="text" onClick={() => onNavigate("progress")}>
          See progress →
        </Button>
      </div>

      <div className="grid grid-cols-3 max-[580px]:grid-cols-1 gap-[13px] max-[580px]:gap-[8px] mb-[27px]">
        <StatsCard
          label="Problems solved"
          value={`${solved.length} / ${TOTAL_DAYS}`}
          note="Compulsory questions only"
        />
        <StatsCard
          label="Overall completion"
          value={`${percent}%`}
          note="Your 50-day challenge"
        />
        <StatsCard
          label="Current focus"
          value={currentPhase?.name || "Not started"}
          note={
            currentPhase
              ? `Days ${currentPhase.range[0]}–${currentPhase.range[1]}`
              : "Challenge has not started"
          }
        />
      </div>

      <div className="grid grid-cols-[1.35fr_1fr] max-[580px]:grid-cols-1 gap-[13px] mb-[32px]">
        <StreakCard
          nextDay={nextDay}
          onOpenDay={onOpenDay}
          currentStreak={currentStreak}
          longestStreak={longestStreak}
        />

        <RoadmapProgress
          solvedCount={solved.length}
          percent={percent}
        />
      </div>

      <div className="flex items-end max-[580px]:items-start justify-between mb-[13px] gap-[15px]">
        <div>
          <h2 className="text-[16px] tracking-[-0.3px] mt-0 mb-[4px] text-[#293646] font-bold">
            Roadmap preview
          </h2>
          <p className="text-[11px] text-[#8993a0] m-0 leading-[1.6]">
            See the topics covered in the challenge.
          </p>
        </div>
        <Button variant="text" onClick={() => onNavigate("roadmap")}>
          Explore all 50 days →
        </Button>
      </div>

      <div className="grid grid-cols-2 max-[580px]:grid-cols-1 gap-[9px]">
        {phases.slice(0, 4).map((phase, index) => (
          <div
            className="bg-white border border-[#e9edf1] rounded-[8px] flex items-center gap-[12px] px-[14px] py-[12px]"
            key={phase.name}
          >
            <span className="text-[11px] text-[#a0a9b3] font-[750]">
              0{index + 1}
            </span>
            <div>
              <strong className="text-[11px] block text-[#394758]">
                {phase.name}
              </strong>
              <small className="text-[9px] text-[#929ba6] block mt-[3px]">
                Days {phase.range[0]}–{phase.range[1]}
              </small>
            </div>
            <span className="ml-auto text-[#98a4b1] text-[14px]">→</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;
