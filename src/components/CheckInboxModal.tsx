import { useState } from "react";
import { motion } from "motion/react";
import { EmailSummaryHeader } from "./EmailSummaryHeader";
import { ModalShell } from "./ModalShell";

interface CheckInboxModalProps {
  email: string;
  onBack: () => void;
  onBackToLogin: () => void;
  onClose: () => void;
}

export function CheckInboxModal({
  email,
  onBack,
  onBackToLogin,
  onClose,
}: CheckInboxModalProps) {
  const [resent, setResent] = useState(false);
  const displayEmail = email || "aanya@example.com";

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="check-inbox-title"
      className="pt-6 text-left"
    >
      <EmailSummaryHeader email={displayEmail} onBack={onBack} />

      <h2
        id="check-inbox-title"
        className="mt-5 text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Check your inbox
      </h2>
      <p className="mt-1 text-[12px] text-[#71717a]">
        We've sent a password reset link to {displayEmail}.
      </p>

      <motion.button
        type="button"
        onClick={onBackToLogin}
        whileHover={{ backgroundColor: "#27272a" }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.15 }}
        className="mt-5 w-full h-[42px] rounded-[8px] bg-[#18181b] text-white text-[13px] font-medium flex items-center justify-center cursor-pointer"
      >
        Back to Log In
      </motion.button>

      <p className="mt-4 text-[11.5px] text-[#71717a]">
        Didn't get it?{" "}
        <button
          type="button"
          onClick={() => setResent(true)}
          className="font-medium text-[#52525b] hover:text-[#18181b] underline underline-offset-2 cursor-pointer"
        >
          {resent ? "Link resent" : "Resend link"}
        </button>
      </p>
    </ModalShell>
  );
}
