import Button from "../components/common/Button";

export function NotFound({ onGoHome }) {
  return (
    <div className="bg-white border border-[#e9edf1] rounded-[10px] p-[32px] max-w-[520px] mx-auto my-[40px] text-center">
      <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
        404
      </span>
      <h1 className="text-[24px] leading-[1.2] tracking-[-0.7px] mt-[8px] mb-[8px] font-[720] text-[#202d3c]">
        Page not found
      </h1>
      <p className="text-[12px] text-[#7c8794] leading-[1.6] mt-0 mb-[20px]">
        The page you are looking for does not exist in this workspace.
      </p>
      {onGoHome && (
        <Button variant="primary" onClick={onGoHome}>
          Back to dashboard <span>→</span>
        </Button>
      )}
    </div>
  );
}

export default NotFound;
