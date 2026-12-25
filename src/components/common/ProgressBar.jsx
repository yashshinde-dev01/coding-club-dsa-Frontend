export function ProgressBar({ percent, size = 'large', className = '' }) {
  const heightClass = size === 'mini' ? 'h-[6px] mt-[11px] mb-[9px]' : 'h-[8px]'
  return (
    <div className={`bg-[#e6eaf0] rounded-[20px] overflow-hidden ${heightClass} ${className}`.trim()}>
      <span
        className="block h-full bg-[#5279a7] rounded-[20px] transition-[width] duration-[250ms]"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}

export default ProgressBar
