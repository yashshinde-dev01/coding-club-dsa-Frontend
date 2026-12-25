export function Modal({ open, title, onClose, children }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="fixed inset-0 border-0 bg-[#162231]/30 cursor-pointer"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative z-10 w-full max-w-[440px] rounded-[10px] border border-[#e9edf1] bg-white p-[22px] shadow-lg"
      >
        {title && (
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="m-0 text-[15px] font-bold text-[#202d3c]">{title}</h3>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="border-0 bg-transparent text-[11px] font-bold text-[#697482] hover:text-[#202d3c] cursor-pointer"
              >
                Close
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

export default Modal
