import Button from "../components/common/Button";
import { formatUserInitial } from "../utils/formatters";

export function Profile({ user, onLogout }) {
  return (
    <>
      <div className="flex items-center justify-between gap-[22px] mb-[22px] max-[580px]:items-start max-[580px]:flex-col max-[580px]:mb-[20px]">
        <div>
          <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
            ACCOUNT SETTINGS
          </span>
          <h1 className="text-[28px] max-[580px]:text-[24px] leading-[1.2] tracking-[-0.9px] mt-[8px] mb-[6px] font-[720] text-[#202d3c]">
            Your profile
          </h1>
          <p className="text-[13px] text-[#7c8794] m-0 leading-[1.6]">
            Basic account details and session controls.
          </p>
        </div>
      </div>

      <section className="bg-white border border-[#e9edf1] rounded-[10px] max-w-[720px] p-[23px]">
        <div className="flex items-center gap-[13px] pb-[20px] border-b border-[#edf0f3]">
          <span className="w-[52px] h-[52px] rounded-full bg-[#e8edf4] text-[#365574] grid place-items-center text-[18px] font-[750] shrink-0">
            {formatUserInitial(user.username)}
          </span>
          <div>
            <h2 className="text-[16px] mt-0 mb-[4px] text-[#2d3d50] font-bold">
              {user.username}
            </h2>
            <p className="text-[10px] text-[#929ba6] m-0">Student account</p>
          </div>
        </div>

        <div className="grid grid-cols-2 max-[580px]:grid-cols-1 gap-[20px] max-[580px]:gap-[15px] py-[21px]">
          <div className="grid gap-[6px]">
            <span className="text-[10px] text-[#8e99a5]">Username</span>
            <strong className="text-[12px] text-[#354456]">
              {user.username}
            </strong>
          </div>
          <div className="grid gap-[6px]">
            <span className="text-[10px] text-[#8e99a5]">Email address</span>
            <strong className="text-[12px] text-[#354456]">{user.email}</strong>
          </div>
          <div className="grid gap-[6px]">
            <span className="text-[10px] text-[#8e99a5]">Challenge</span>
            <strong className="text-[12px] text-[#354456]">
              50-Day DSA Challenge
            </strong>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#edf0f3] pt-[18px]">
          <div>
            <strong className="text-[12px] text-[#39485a]">Sign out</strong>
            <p className="text-[10px] text-[#929ba6] mt-[4px] mb-0">
              End this demo session on this device.
            </p>
          </div>
          <Button variant="danger" onClick={onLogout}>
            Log out
          </Button>
        </div>

        <p className="text-[9px] text-[#9aa3ad] mt-[14px] mb-0">
          This is a frontend-only preview. Profile details are temporary demo
          data and are not saved to an account.
        </p>
      </section>
    </>
  );
}

export default Profile;
