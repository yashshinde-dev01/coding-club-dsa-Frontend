import AuthLayout from "../components/auth/AuthLayout";
import Button from "../components/common/Button";

export function Register({ onSubmit, onSwitchToLogin, notice }) {
  return (
    <AuthLayout>
      <span className="text-[10px] font-[750] tracking-[1.15px] text-[#71869d]">
        GET STARTED
      </span>
      <h2 className="text-[25px] max-[580px]:text-[23px] tracking-[-0.8px] mt-[10px] mb-[7px] text-[#273648] font-bold">
        Create your account
      </h2>
      <p className="text-[11px] text-[#87929f] mt-0 mb-[27px]">
        Join the challenge and start building your DSA habit.
      </p>

      {notice && (
        <div
          className="bg-[#fff8e9] border border-[#f0dfb8] rounded-[7px] px-[13px] py-[10px] -mt-[11px] mb-[17px] text-[11px] text-[#80622c] flex justify-between gap-[10px]"
          role="status"
        >
          {notice}
        </div>
      )}

      <form className="grid gap-[16px]" onSubmit={onSubmit}>
        <label className="grid gap-[7px] text-[#4c5969] text-[10px] font-bold">
          Username
          <input
            name="username"
            placeholder="e.g. yashshinde"
            autoComplete="username"
            required
            className="w-full h-[42px] border border-[#dfe5eb] rounded-[6px] px-[12px] text-[#344253] bg-white text-[11px] font-normal outline-none placeholder:text-[#b0b8c1] focus:border-[#7e9cbd] focus:shadow-[0_0_0_3px_#edf3f8]"
          />
        </label>
        <label className="grid gap-[7px] text-[#4c5969] text-[10px] font-bold">
          Email address
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="w-full h-[42px] border border-[#dfe5eb] rounded-[6px] px-[12px] text-[#344253] bg-white text-[11px] font-normal outline-none placeholder:text-[#b0b8c1] focus:border-[#7e9cbd] focus:shadow-[0_0_0_3px_#edf3f8]"
          />
        </label>
        <label className="grid gap-[7px] text-[#4c5969] text-[10px] font-bold">
          Password
          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="new-password"
            minLength={6}
            required
            className="w-full h-[42px] border border-[#dfe5eb] rounded-[6px] px-[12px] text-[#344253] bg-white text-[11px] font-normal outline-none placeholder:text-[#b0b8c1] focus:border-[#7e9cbd] focus:shadow-[0_0_0_3px_#edf3f8]"
          />
        </label>
        <div className="-mt-[7px] px-[11px] py-[10px] bg-[#f6f8fa] rounded-[6px] grid gap-[4px]">
          <strong className="text-[9px] text-[#66788c]">
            Password requirement
          </strong>
          <span className="text-[9px] leading-[1.5] text-[#929ba6]">
            Use at least 6 characters. Choose a password you don&apos;t use
            elsewhere.
          </span>
        </div>
        <Button variant="primary" wide type="submit">
          Create account <span>→</span>
        </Button>
      </form>

      <p className="text-center text-[10px] text-[#818c98] my-[21px]">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="border-0 bg-transparent text-[#345a83] text-[10px] font-[750] pl-[3px] p-0 cursor-pointer"
        >
          Sign in
        </button>
      </p>
      <p className="text-center text-[#a0a8b1] text-[9px] leading-[1.5] mb-0">
        Frontend preview · Demo forms only · No account data is sent anywhere
      </p>
    </AuthLayout>
  );
}

export default Register;
