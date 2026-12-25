export function Loader({ label = "Loading..." }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-12 text-[#697482]"
      role="status"
      aria-live="polite"
    >
      <span className="h-7 w-7 animate-spin rounded-full border-2 border-[#dfe4ea] border-t-[#294b73]" />
      <span className="text-[12px] font-medium">{label}</span>
    </div>
  );
}

export default Loader;
