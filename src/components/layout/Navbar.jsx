import { formatBreadcrumb, formatUserInitial } from "../../utils/formatters";

export function Navbar({
  page,
  selectedDay,
  navItems,
  user,
  mobileNavOpen,
  onToggleMobileNav,
  coins = 0,
}) {
  return (
    <header className="h-[66px] max-[580px]:h-[58px] bg-white border-b border-[#e8ebef] flex items-center justify-between px-[42px] max-[1100px]:px-[30px] max-[800px]:px-[22px] max-[800px]:gap-[14px] max-[580px]:px-[16px] sticky top-0 z-10">
      <button
        type="button"
        className="hidden max-[800px]:flex flex-col gap-[4px] border-0 bg-transparent p-[6px] -ml-[6px] cursor-pointer"
        onClick={() => onToggleMobileNav(!mobileNavOpen)}
        aria-label="Toggle navigation"
      >
        <span className="w-[17px] h-[2px] bg-[#617080] rounded-[2px]" />
        <span className="w-[17px] h-[2px] bg-[#617080] rounded-[2px]" />
        <span className="w-[17px] h-[2px] bg-[#617080] rounded-[2px]" />
      </button>

      <div className="text-[12px] text-[#697482] font-[550] max-[800px]:mr-auto">
        Coding Club <span className="text-[#c3cad2] px-[9px]">/</span>{" "}
        {formatBreadcrumb(page, selectedDay, navItems)}
      </div>

      <div className="flex items-center gap-[15px]">
        <div className="flex items-center gap-[8px]">
          <span className="inline-flex animate-[spin_3s_linear_infinite] text-[25px]">
            🪙
          </span>
          <span className="text-[13px] font-[750] text-[#B8860B] tabular-nums">
            {coins}
          </span>
          <span className="text-[10px] font-[650] text-[#8993a0] max-[580px]:hidden">
            Goldie Coins
          </span>
        </div>

        <span className="w-[29px] h-[29px] rounded-full bg-[#e8edf4] text-[#365574] grid place-items-center text-[11px] font-[750] shrink-0">
          {formatUserInitial(user.username)}
        </span>
      </div>
    </header>
  );
}

export default Navbar;
