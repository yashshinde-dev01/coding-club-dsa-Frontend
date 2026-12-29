
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export function MainLayout({
  navItems,
  page,
  selectedDay,
  completedDays,
  percent,
  user,
  coins,
  mobileNavOpen,
  onToggleMobileNav,
  onCloseMobileNav,
  onNavigate,
  notice,
  onDismissNotice,
  children,
}) {
  return (
    <div className="min-h-screen">
      <Sidebar
        navItems={navItems}
        page={page}
        completedDays={completedDays}
        percent={percent}
        user={user}
        mobileNavOpen={mobileNavOpen}
        onCloseMobileNav={onCloseMobileNav}
        onNavigate={onNavigate}
      />
      <main className="ml-[252px] max-[1100px]:ml-[225px] max-[800px]:ml-0 min-h-screen flex flex-col">
        <Navbar
          page={page}
          selectedDay={selectedDay}
          navItems={navItems}
          user={user}
          coins={coins}
          mobileNavOpen={mobileNavOpen}
          onToggleMobileNav={onToggleMobileNav}
        />
        <div className="w-[min(1120px,100%)] mx-auto pt-[36px] px-[42px] pb-[56px] max-[1100px]:px-[30px] max-[800px]:pt-[29px] max-[800px]:px-[22px] max-[800px]:pb-[45px] max-[580px]:pt-[25px] max-[580px]:px-[16px] max-[580px]:pb-[38px] flex-1">
          {notice && (
            <div
              className="bg-[#fff8e9] border border-[#f0dfb8] rounded-[7px] px-[13px] py-[10px] mb-[17px] text-[11px] text-[#80622c] flex justify-between gap-[10px]"
              role="status"
            >
              <span>{notice}</span>
              <button
                type="button"
                onClick={onDismissNotice}
                className="border-0 bg-transparent text-[#80622c] text-[10px] font-bold cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
          {children}
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default MainLayout;
