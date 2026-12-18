import { motion } from "motion/react";
import { EmailSummaryHeader } from "./EmailSummaryHeader";
import { ModalShell } from "./ModalShell";

interface ResetPasswordModalProps {
  email: string;
  onBack: () => void;
  onEditEmail: () => void;
  onSendResetLink: () => void;
  onClose: () => void;
}

export function ResetPasswordModal({
  email,
  onBack,
  onEditEmail,
  onSendResetLink,
  onClose,
}: ResetPasswordModalProps) {
  const displayEmail = email || "aanya@example.com";

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="reset-password-title"
      className="pt-6 text-left"
    >
      <EmailSummaryHeader
        email={displayEmail}
        onBack={onBack}
        onEdit={onEditEmail}
      />

      <h2
        id="reset-password-title"
        className="mt-5 text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Reset your password
      </h2>
      <p className="mt-1 text-[12px] text-[#71717a]">
        We'll send a reset link to the email above.
      </p>

      <motion.button
        type="button"
        onClick={onSendResetLink}
        whileHover={{ backgroundColor: "#27272a" }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.15 }}
        className="mt-5 w-full h-[42px] rounded-[8px] bg-[#18181b] text-white text-[13px] font-medium flex items-center justify-center cursor-pointer"
      >
        Send Reset Link
      </motion.button>
    </ModalShell>
  );
}
