import { ArrowLeftIcon } from "./Icons";

interface EmailSummaryHeaderProps {
  email: string;
  onBack: () => void;
  onEdit?: () => void;
}

export function EmailSummaryHeader({
  email,
  onBack,
  onEdit,
}: EmailSummaryHeaderProps) {
  return (
    <>
      <button
        type="button"
        onClick={onBack}
        aria-label="Go back"
        className="inline-flex items-center justify-center w-6 h-6 -ml-1 text-[#52525b] hover:text-[#18181b] transition-colors cursor-pointer"
      >
        <ArrowLeftIcon className="w-4 h-4" />
      </button>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-[8px] bg-[#efeee9] px-3.5 py-2.5">
        <span className="text-[12.5px] text-[#3f3f46] truncate">{email}</span>
        <button
          type="button"
          onClick={onEdit ?? onBack}
          className="text-[12px] font-semibold text-[#18181b] hover:underline shrink-0 cursor-pointer"
        >
          Edit
        </button>
      </div>
    </>
  );
}
