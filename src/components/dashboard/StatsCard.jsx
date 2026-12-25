export function StatsCard({ label, value, note }) {
  return (
    <div className="bg-white border border-[#e9edf1] rounded-[9px] px-[18px] py-[17px] min-h-[112px] max-[580px]:min-h-0 max-[580px]:px-[15px] max-[580px]:py-[13px]">
      <span className="block text-[11px] text-[#788493]">{label}</span>
      <strong className="block text-[24px] max-[580px]:text-[21px] tracking-[-0.7px] text-[#26384d] mt-[8px] mb-[3px] max-[580px]:mt-[5px] max-[580px]:mb-[2px]">
        {value}
      </strong>
      <small className="text-[10px] text-[#9aa3ad]">{note}</small>
    </div>
  );
}

export default StatsCard;
