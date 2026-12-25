import Button from "../common/Button";

export function WelcomeCard({
  user,
  solvedCount,
  nextDay,
  onNavigate,
  onOpenDay,
}) {
  return (
    <>
      <div className="flex items-end justify-between gap-[22px] mb-[26px] max-[580px]:items-start max-[580px]:flex-col max-[580px]:mb-[20px]">
        <div>
          <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
            YOUR LEARNING SPACE
          </span>
          <h1 className="text-[28px] max-[580px]:text-[24px] leading-[1.2] tracking-[-0.9px] mt-[8px] mb-[7px] font-[720] text-[#202d3c]">
            Good to see you, {user.username}.
          </h1>
          <p className="text-[13px] text-[#7c8794] m-0 leading-[1.6]">
            Make today count. Progress comes from showing up consistently.
          </p>
        </div>
        <Button
          variant="secondary"
          className="max-[580px]:self-start"
          onClick={() => onNavigate("roadmap")}
        >
          View roadmap <span>→</span>
        </Button>
      </div>

      <section className="bg-[#294768] text-white rounded-[12px] min-h-[255px] max-[580px]:min-h-0 px-[34px] py-[30px] max-[580px]:px-[22px] max-[580px]:py-[24px] flex justify-between relative overflow-hidden mb-[34px] after:content-[''] after:absolute after:w-[300px] after:h-[300px] after:border after:border-white/[0.09] after:rounded-full after:right-[120px] after:-top-[170px] after:shadow-[0_0_0_34px_rgba(255,255,255,0.025),0_0_0_70px_rgba(255,255,255,0.02)]">
        <div className="max-w-[490px] relative z-[1]">
          <span className="text-[9px] font-[750] tracking-[1.5px] text-[#c3d2e1]">
            THE 50-DAY CHALLENGE
          </span>
          <h2 className="text-[27px] max-[580px]:text-[23px] tracking-[-0.8px] leading-[1.22] mt-[12px] mb-[10px] font-bold">
            Build your DSA
            <br />
            foundation, one day at a time.
          </h2>
          <p className="text-[12px] max-[580px]:text-[11px] leading-[1.7] text-[#d0dbe6] max-w-[430px] mt-0 mb-[20px]">
            Follow the roadmap, solve the compulsory problem, and build a habit
            that lasts beyond these 50 days.
          </p>
          <Button variant="light" onClick={() => onOpenDay(nextDay)}>
            Continue Day {nextDay} <span>→</span>
          </Button>
        </div>
        <div className="w-[190px] max-[1100px]:w-[160px] self-center border-l border-white/[0.19] pl-[30px] max-[1100px]:pl-[22px] relative z-[1] max-[580px]:hidden">
          <div className="text-[62px] leading-none font-[750] tracking-[-3px]">
            50
          </div>
          <span className="text-[11px] text-[#d0dbe6]">
            days of focused practice
          </span>
          <div className="h-px bg-white/[0.18] mt-[19px] mb-[13px]" />
          <div className="flex items-center gap-[10px]">
            <strong className="text-[21px]">{solvedCount}</strong>
            <span className="text-[10px] text-[#d0dbe6]">
              problems completed
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default WelcomeCard;
