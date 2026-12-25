import DayCard from "./DayCard";

export function DayGrid({ days, solved, currentDay, onOpenDay }) {
  return (
    <div className="grid grid-cols-4 max-[1100px]:grid-cols-3 max-[580px]:grid-cols-2 gap-[9px] max-[580px]:gap-[7px]">
      {days.map((day) => (
        <DayCard
          key={day.day}
          day={day}
          isDone={solved.includes(day.day)}
          isUnlocked={day.day <= currentDay}
          onOpenDay={onOpenDay}
        />
      ))}
    </div>
  );
}

export default DayGrid;
