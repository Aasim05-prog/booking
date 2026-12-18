import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { EmailSummaryHeader } from "./EmailSummaryHeader";
import { AlertTriangleIcon, EyeIcon, EyeOffIcon } from "./Icons";
import { ModalShell } from "./ModalShell";

interface CreatePasswordModalProps {
  email: string;
  password: string;
  forceShowWeakError?: boolean;
  onPasswordChange: (value: string) => void;
  onBack: () => void;
  onCreateAccount: () => void;
  onClose: () => void;
}

export function isStrongPassword(value: string): boolean {
  return (
    value.length >= 8 &&
    /[A-Za-z]/.test(value) &&
    /\d/.test(value) &&
    /[^A-Za-z0-9]/.test(value)
  );
}

export function CreatePasswordModal({
  email,
  password,
  forceShowWeakError = false,
  onPasswordChange,
  onBack,
  onCreateAccount,
  onClose,
}: CreatePasswordModalProps) {
  const [showPassword, setShowPassword] = useState(forceShowWeakError);

  const hasPassword = password.length > 0;
  const isStrong = isStrongPassword(password);
  const isWeak = hasPassword && !isStrong;
  const showError = forceShowWeakError ? isWeak || !hasPassword : isWeak;
  const canSubmit = hasPassword && isStrong;
  const displayEmail = email || "new.creator@example.com";

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    onCreateAccount();
  };

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="create-password-title"
      className="pt-6 text-left"
    >
      <EmailSummaryHeader email={displayEmail} onBack={onBack} />

      <h2
        id="create-password-title"
        className="mt-5 text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Create a password
      </h2>
      <p className="mt-1 text-[12px] text-[#71717a]">
        You're creating a new Creators.app account.
      </p>

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
            placeholder="Create a password"
            autoComplete="new-password"
            aria-label="Create a password"
            aria-invalid={showError || undefined}
            className={`w-full h-[42px] pl-3.5 pr-10 rounded-[8px] border bg-white text-[13px] text-[#18181b] placeholder:text-[#a1a1aa] focus:outline-none transition-colors ${
              showError
                ? "border-[#b91c1c] focus:border-[#b91c1c]"
                : "border-[#e4e4e7] focus:border-[#18181b]"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52525b] hover:text-[#18181b] transition-colors cursor-pointer"
          >
            {showPassword ? (
              <EyeOffIcon className="w-4 h-4" />
            ) : (
              <EyeIcon className="w-4 h-4" />
            )}
          </button>
        </div>

        {showError ? (
          <p
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-[10.5px] text-[#b91c1c]"
          >
            <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
            <span>
              Password must be 8+ characters and include a letter, a number, and
              a symbol
            </span>
          </p>
        ) : (
          <p className="mt-2 text-[11px] text-[#71717a]">
            Use 8+ characters with a mix of letters, numbers &amp; symbols.
          </p>
        )}

        <motion.button
          type="submit"
          disabled={!canSubmit}
          animate={{
            backgroundColor: canSubmit ? "#18181b" : "#e4e4e7",
            color: canSubmit ? "#ffffff" : "#a1a1aa",
          }}
          whileHover={canSubmit ? { backgroundColor: "#27272a" } : undefined}
          whileTap={canSubmit ? { scale: 0.99 } : undefined}
          transition={{ duration: 0.18 }}
          className={`mt-4 w-full h-[42px] rounded-[8px] text-[13px] font-medium flex items-center justify-center ${
            canSubmit ? "cursor-pointer" : "cursor-not-allowed"
          }`}
        >
          Create Account
        </motion.button>
      </form>
    </ModalShell>
  );
}
