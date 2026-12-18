import { motion } from "motion/react";
import { AlertTriangleIcon } from "./Icons";
import { ModalShell } from "./ModalShell";

interface UploadFailedModalProps {
  onCancel: () => void;
  onTryAgain: () => void;
  onClose: () => void;
}

export function UploadFailedModal({
  onCancel,
  onTryAgain,
  onClose,
}: UploadFailedModalProps) {
  return (
    <ModalShell
      onClose={onClose}
      labelledBy="upload-failed-title"
      className="pt-7 text-center"
    >
      <h2
        id="upload-failed-title"
        className="text-[18px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Upload failed
      </h2>
      <p className="mt-1 text-[12px] text-[#71717a]">
        Check your connection and try again.
      </p>

      {/* Square Error Placeholder */}
      <div className="mt-4 w-full max-w-[280px] aspect-square mx-auto rounded-[10px] bg-[#efeee9] flex flex-col items-center justify-center gap-2.5">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-xs text-[#3f3f46]">
          <AlertTriangleIcon className="w-4 h-4" />
        </div>
        <span className="text-[12px] text-[#52525b]">Upload failed</span>
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-[40px] rounded-[8px] text-[13px] font-medium text-[#52525b] hover:bg-neutral-100 bg-white transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <motion.button
          type="button"
          onClick={onTryAgain}
          whileHover={{ backgroundColor: "#27272a" }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.15 }}
          className="h-[40px] rounded-[8px] text-[13px] font-medium bg-[#18181b] text-white cursor-pointer"
        >
          Try Again
        </motion.button>
      </div>
    </ModalShell>
  );
}
