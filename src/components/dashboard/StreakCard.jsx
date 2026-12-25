export function StreakCard({
  nextDay,
  onOpenDay,
  currentStreak,
  longestStreak,
}) {
  return (
    <section className="bg-white border border-[#e9edf1] rounded-[10px] p-[19px]">

      {/* Streak statistics */}
      <div className="grid grid-cols-2 gap-[12px] mb-[20px]">

        <div className="bg-[#fff7ed] rounded-[9px] p-[13px]">
          <div className="flex items-center gap-[7px] mb-[8px]">
            <span className="text-[19px]">🔥</span>
            <span className="text-[10px] font-bold text-[#a65b20]">
              CURRENT STREAK
            </span>
          </div>

          <strong className="text-[25px] text-[#293646]">
            {currentStreak ?? 0}
          </strong>

          <p className="text-[10px] text-[#929ba6] m-0">
            Consecutive days
          </p>
        </div>

        <div className="bg-[#f5f7ff] rounded-[9px] p-[13px]">
          <div className="flex items-center gap-[7px] mb-[8px]">
            <span className="text-[19px]">🏆</span>
            <span className="text-[10px] font-bold text-[#536c9b]">
              MAXIMUM STREAK
            </span>
          </div>

          <strong className="text-[25px] text-[#293646]">
            {longestStreak ?? 0}
          </strong>

          <p className="text-[10px] text-[#929ba6] m-0">
            Personal best
          </p>
        </div>

      </div>

      {/* Existing next-day section */}
      <div className="flex justify-between items-start gap-[12px]">
        <div>
          <h3 className="text-[13px] mt-0 mb-[4px] text-[#2c3949] font-bold">
            Pick up where you left off
          </h3>

          <p className="text-[10px] text-[#929ba6] m-0">
            Your next step is ready.
          </p>
        </div>

        <span className="text-[8px] tracking-[0.8px] font-extrabold text-[#64805f] bg-[#edf4eb] rounded-[20px] px-[8px] py-[6px] whitespace-nowrap">
          IN PROGRESS
        </span>
      </div>

      <div className="flex items-center gap-[13px] mt-[20px] pt-[16px] border-t border-[#eff1f4]">

        <div className="w-[43px] h-[43px] rounded-[8px] bg-[#edf2f7] text-[#3e5d80] grid place-items-center text-[17px] font-[750]">
          {String(nextDay).padStart(2, "0")}
        </div>

        <div className="grid gap-[4px] min-w-0">
          <strong className="text-[11px] text-[#334253]">
            Day {nextDay} ·{" "}
            {nextDay <= 5
              ? "Programming Fundamentals"
              : "Arrays"}
          </strong>

          <span className="text-[10px] text-[#778392]">
            {nextDay <= 5
              ? "Practice the fundamentals"
              : "Start building array patterns"}
          </span>

          <small className="text-[9px] text-[#9ba4ae]">
            1 compulsory question · Optional practice available
          </small>
        </div>

        <button
          type="button"
          className="ml-auto border border-[#e2e7ed] bg-white w-[31px] h-[31px] rounded-full text-[#46688e] text-[17px] cursor-pointer hover:bg-[#f1f5f8]"
          onClick={() => onOpenDay(nextDay)}
          aria-label="Open next day"
        >
          →
        </button>

      </div>
    </section>
  );
}

export default StreakCard;
