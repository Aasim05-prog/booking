import { useEffect, type ReactNode } from "react";
import { motion } from "motion/react";

interface ModalShellProps {
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}

export function ModalShell({
  onClose,
  labelledBy,
  children,
  className = "",
}: ModalShellProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-white/75 backdrop-blur-[1.5px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[408px] bg-white rounded-[14px] border border-[#e9e9ec] shadow-[0_12px_40px_rgba(0,0,0,0.08)] px-8 pt-7 pb-7 ${className}`}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
