
import { formatUserInitial } from "../../utils/formatters";
import { TOTAL_DAYS } from "../../utils/constants";
import ProgressBar from "../common/ProgressBar";

export function Sidebar({
  navItems,
  page,
  completedDays,
  percent,
  user,
  mobileNavOpen,
  onCloseMobileNav,
  onNavigate,
}) {
  return (
    <>
      {mobileNavOpen && (
        <button
          type="button"
          className="hidden max-[800px]:block fixed inset-0 bg-[#162231]/[0.28] border-0 z-[15] cursor-pointer"
          aria-label="Close navigation"
          onClick={onCloseMobileNav}
        />
      )}

      <aside
        className={`w-[252px] max-[1100px]:w-[225px] bg-white border-r border-[#e8ebef] fixed inset-y-0 left-0 flex flex-col pt-[27px] px-[18px] pb-[18px] z-20 max-[800px]:transition-transform max-[800px]:duration-200 max-[800px]:ease-out max-[800px]:shadow-[12px_0_30px_rgba(24,38,53,0.08)] ${
          mobileNavOpen
            ? "max-[800px]:translate-x-0"
            : "max-[800px]:-translate-x-full"
        }`}
      >
        {/* Coding Club Logo */}
        <div className="flex items-center gap-[11px] px-[9px] pb-[34px]">
          <div className="w-[44px] h-[44px] rounded-full border-2 border-black overflow-hidden shrink-0">
            <img
              src="/images/clublogo2.png"
              alt="Coding Club Logo"
              className="w-full h-full object-cover scale-110"
              loading="eager"
              decoding="async"
            />
          </div>

          <div>
            <strong className="block text-[15px] tracking-[-0.2px] text-[#202a36]">
              Coding Club
            </strong>
            <span className="block text-[#8993a0] text-[10px] mt-[3px] tracking-[0.2px]">
              50-Day DSA Challenge
            </span>
          </div>
        </div>

        <div className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3] px-[12px] pb-[11px]">
          WORKSPACE
        </div>

        <nav className="grid gap-[5px]" aria-label="Main navigation">
          {navItems.map(([id, label]) => {
            const isActive =
              page === id || (id === "roadmap" && page === "day");

            return (
              <button
                type="button"
                key={id}
                className={`border-0 text-left flex items-center gap-[12px] px-[13px] py-[12px] rounded-[8px] text-[13px] cursor-pointer transition-[background-color,color] duration-150 ${
                  isActive
                    ? "bg-[#edf2f8] text-[#29496f] font-bold hover:bg-[#edf2f8] hover:text-[#29496f]"
                    : "bg-transparent text-[#66717e] font-[550] hover:bg-[#f5f7fa] hover:text-[#263d5a]"
                }`}
                onClick={() => onNavigate(id)}
              >
                <span
                  className={`w-[6px] h-[6px] rounded-full ${
                    isActive ? "bg-[#426b9e]" : "bg-[#c3cad3]"
                  }`}
                />
                {label}
              </button>
            );
          })}

          {/* Admin-only navigation */}
          {user?.role === "admin" && (
            <>
              <button
                type="button"
                className={`border-0 text-left flex items-center gap-[12px] px-[13px] py-[12px] rounded-[8px] text-[13px] cursor-pointer transition-[background-color,color] duration-150 ${
                  page === "admin-stats"
                    ? "bg-[#edf2f8] text-[#29496f] font-bold hover:bg-[#edf2f8] hover:text-[#29496f]"
                    : "bg-transparent text-[#66717e] font-[550] hover:bg-[#f5f7fa] hover:text-[#263d5a]"
                }`}
                onClick={() => onNavigate("admin-stats")}
              >
                <span
                  className={`w-[6px] h-[6px] rounded-full ${
                    page === "admin-stats"
                      ? "bg-[#426b9e]"
                      : "bg-[#c3cad3]"
                  }`}
                />
                Admin Stats
              </button>

              <button
                type="button"
                className={`border-0 text-left flex items-center gap-[12px] px-[13px] py-[12px] rounded-[8px] text-[13px] cursor-pointer transition-[background-color,color] duration-150 ${
                  page === "student-management"
                    ? "bg-[#edf2f8] text-[#29496f] font-bold hover:bg-[#edf2f8] hover:text-[#29496f]"
                    : "bg-transparent text-[#66717e] font-[550] hover:bg-[#f5f7fa] hover:text-[#263d5a]"
                }`}
                onClick={() => onNavigate("student-management")}
              >
                <span
                  className={`w-[6px] h-[6px] rounded-full ${
                    page === "student-management"
                      ? "bg-[#426b9e]"
                      : "bg-[#c3cad3]"
                  }`}
                />
                Student Management
              </button>
            </>
          )}
        </nav>

        <div className="mt-auto">
          <div className="mx-[3px] mb-[18px] px-[14px] py-[16px] bg-[#f6f8fa] border border-[#edf0f3] rounded-[10px]">
            <span className="text-[9px] font-[750] tracking-[1.15px] text-[#8a95a3]">
              YOUR CHALLENGE
            </span>

            <strong className="block mt-[9px] text-[16px] text-[#26394f]">
              {completedDays} of {TOTAL_DAYS} days
            </strong>

            <ProgressBar percent={percent} size="mini" />

            <small className="text-[10px] text-[#7f8995] leading-[1.45] block">
              Keep showing up. One problem at a time.
            </small>
          </div>

          <button
            type="button"
            className="flex items-center w-full border-0 border-t border-[#edf0f3] bg-white pt-[15px] px-[5px] pb-[3px] text-left gap-[10px] cursor-pointer"
            onClick={() => onNavigate("profile")}
          >
            <span className="w-[34px] h-[34px] rounded-full bg-[#e8edf4] text-[#365574] grid place-items-center text-[13px] font-[750] shrink-0">
              {formatUserInitial(user.username)}
            </span>

            <span className="grid gap-[3px] min-w-0">
              <strong className="text-[12px] text-[#303b48]">
                {user.username}
              </strong>
              <small className="text-[10px] text-[#929ba6]">
                Student account
              </small>
            </span>

            <span className="ml-auto text-[#8b95a1] text-[20px] tracking-[1px]">
              ···
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
