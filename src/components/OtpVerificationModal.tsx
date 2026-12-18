import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion } from "motion/react";
import { AlertTriangleIcon, ArrowLeftIcon } from "./Icons";
import { ModalShell } from "./ModalShell";

interface OtpVerificationModalProps {
  phoneNumber: string;
  digits: string[];
  errorMessage?: string | null;
  onDigitsChange: (next: string[]) => void;
  onClearError?: () => void;
  onBack: () => void;
  onVerify: () => void;
  onClose: () => void;
}

const OTP_LENGTH = 6;
const INITIAL_SECONDS = 30;

export function OtpVerificationModal({
  phoneNumber,
  digits,
  errorMessage = null,
  onDigitsChange,
  onClearError,
  onBack,
  onVerify,
  onClose,
}: OtpVerificationModalProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  const isComplete = digits.every((digit) => /^\d$/.test(digit));
  const hasError = Boolean(errorMessage);
  const displayPhone = phoneNumber.trim() || "+91 98765 43210";

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (index: number, raw: string) => {
    onClearError?.();
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      onDigitsChange(next);
      return;
    }

    const next = [...digits];
    const chars = cleaned.slice(0, OTP_LENGTH - index).split("");
    chars.forEach((char, offset) => {
      next[index + offset] = char;
    });
    onDigitsChange(next);

    const nextFocusIndex = Math.min(index + chars.length, OTP_LENGTH - 1);
    inputRefs.current[nextFocusIndex]?.focus();
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      onClearError?.();
      const next = [...digits];
      next[index - 1] = "";
      onDigitsChange(next);
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    event.preventDefault();
    onClearError?.();
    const next = Array.from({ length: OTP_LENGTH }, (_, idx) => pasted[idx] ?? "");
    onDigitsChange(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH) - 1;
    if (focusIdx >= 0) {
      inputRefs.current[focusIdx]?.focus();
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!isComplete) return;
    onVerify();
  };

  const formattedSeconds = `00:${String(secondsLeft).padStart(2, "0")}`;

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="otp-modal-title"
      className="pt-6 text-left"
    >
      <button
        type="button"
        onClick={onBack}
        aria-label="Go back"
        className="inline-flex items-center justify-center w-6 h-6 -ml-1 text-[#52525b] hover:text-[#18181b] transition-colors cursor-pointer"
      >
        <ArrowLeftIcon className="w-4 h-4" />
      </button>

      <h2
        id="otp-modal-title"
        className="mt-4 text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Enter verification code
      </h2>
      <p className="mt-1 text-[12px] text-[#71717a]">
        We sent a 6-digit code to {displayPhone}.
      </p>

      <form onSubmit={handleSubmit} className="mt-5">
        <div className="grid grid-cols-6 gap-2.5">
          {Array.from({ length: OTP_LENGTH }).map((_, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={digits[index] ?? ""}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              aria-label={`Verification digit ${index + 1}`}
              aria-invalid={hasError || undefined}
              className={`w-full h-[46px] rounded-[8px] border bg-white text-center text-[15px] font-medium focus:outline-none transition-colors ${
                hasError
                  ? "border-[#b91c1c] text-[#b91c1c] focus:border-[#b91c1c]"
                  : "border-[#e4e4e7] text-[#18181b] focus:border-[#18181b]"
              }`}
            />
          ))}
        </div>

        {hasError && (
          <p
            role="alert"
            className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#b91c1c]"
          >
            <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMessage}</span>
          </p>
        )}

        <p className="mt-3.5 text-center text-[11px] text-[#71717a]">
          Didn't get a code?{" "}
          {secondsLeft > 0 ? (
            <span className="font-medium text-[#52525b]">
              Resend in {formattedSeconds}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setSecondsLeft(INITIAL_SECONDS)}
              className="font-semibold text-[#18181b] hover:underline cursor-pointer"
            >
              Resend code
            </button>
          )}
        </p>

        <motion.button
          type="submit"
          disabled={!isComplete}
          animate={{
            backgroundColor: isComplete ? "#18181b" : "#e4e4e7",
            color: isComplete ? "#ffffff" : "#a1a1aa",
          }}
          whileHover={isComplete ? { backgroundColor: "#27272a" } : undefined}
          whileTap={isComplete ? { scale: 0.99 } : undefined}
          transition={{ duration: 0.18 }}
          className={`mt-4 w-full h-[42px] rounded-[8px] text-[13px] font-medium flex items-center justify-center ${
            isComplete ? "cursor-pointer" : "cursor-not-allowed"
          }`}
        >
          Verify
        </motion.button>
      </form>
    </ModalShell>
  );
}
