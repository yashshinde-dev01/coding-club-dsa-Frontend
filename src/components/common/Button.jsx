const baseStyles =
  "border border-transparent rounded-[7px] px-[14px] py-[10px] text-[12px] font-[650] inline-flex items-center justify-center gap-[14px] cursor-pointer transition-[background-color,border-color,transform] duration-150 hover:-translate-y-px";

const variantStyles = {
  primary:
    "bg-[#294b73] text-white hover:bg-[#203e63] disabled:opacity-65 disabled:cursor-default disabled:transform-none",
  secondary:
    "bg-white border-[#dfe4ea] text-[#415368] hover:bg-[#f7f9fb] hover:border-[#cbd4df]",
  light: "bg-white text-[#2c496b] hover:bg-[#edf2f7]",
  danger: "bg-white text-[#a74747] border-[#e8cccc] hover:bg-[#fff8f8]",
  text: "border-0 bg-transparent text-[#42668e] text-[11px] font-bold px-0 py-[6px] hover:text-[#213f65] hover:translate-y-0",
};

export function Button({
  variant = "primary",
  wide = false,
  className = "",
  type = "button",
  children,
  ...props
}) {
  const layoutClass = variant === "text" ? "" : baseStyles;
  const wideClass = wide ? "w-full px-[15px] py-[12px] mt-[5px]" : "";
  return (
    <button
      type={type}
      className={`${layoutClass} ${variantStyles[variant] || ""} ${wideClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
