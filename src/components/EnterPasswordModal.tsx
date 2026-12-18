import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { EmailSummaryHeader } from "./EmailSummaryHeader";
import { AlertTriangleIcon, EyeIcon, EyeOffIcon } from "./Icons";
import { ModalShell } from "./ModalShell";

interface EnterPasswordModalProps {
  email: string;
  password: string;
  errorMessage?: string | null;
  onPasswordChange: (value: string) => void;
  onClearError?: () => void;
  onBack: () => void;
  onForgotPassword: () => void;
  onLogin: () => void;
  onClose: () => void;
}

export function EnterPasswordModal({
  email,
  password,
  errorMessage = null,
  onPasswordChange,
  onClearError,
  onBack,
  onForgotPassword,
  onLogin,
  onClose,
}: EnterPasswordModalProps) {
  const [showPassword, setShowPassword] = useState(false);

  const hasPassword = password.length > 0;
  const hasError = Boolean(errorMessage);
  const displayEmail = email || "aanya@example.com";

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!hasPassword) return;
    onLogin();
  };

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="password-modal-title"
      className="pt-6 text-left"
    >
      <EmailSummaryHeader email={displayEmail} onBack={onBack} />

      <h2
        id="password-modal-title"
        className="mt-5 text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Enter your password
      </h2>
      <p className="mt-1 text-[12px] text-[#71717a]">
        Welcome back! Enter your password to continue.
      </p>

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              onPasswordChange(e.target.value);
              onClearError?.();
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
            aria-label="Password"
            aria-invalid={hasError || undefined}
            className={`w-full h-[42px] pl-3.5 pr-10 rounded-[8px] border bg-white text-[13px] text-[#18181b] placeholder:text-[#a1a1aa] focus:outline-none transition-colors ${
              hasError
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

        {hasError && (
          <p
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-[11px] text-[#b91c1c]"
          >
            <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMessage}</span>
          </p>
        )}

        <div className="mt-2.5 flex justify-end">
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-[11.5px] font-semibold text-[#18181b] hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        <motion.button
          type="submit"
          disabled={!hasPassword}
          animate={{
            backgroundColor: hasPassword ? "#18181b" : "#e4e4e7",
            color: hasPassword ? "#ffffff" : "#a1a1aa",
          }}
          whileHover={hasPassword ? { backgroundColor: "#27272a" } : undefined}
          whileTap={hasPassword ? { scale: 0.99 } : undefined}
          transition={{ duration: 0.18 }}
          className={`mt-4 w-full h-[42px] rounded-[8px] text-[13px] font-medium flex items-center justify-center ${
            hasPassword ? "cursor-pointer" : "cursor-not-allowed"
          }`}
        >
          Log In
        </motion.button>
      </form>
    </ModalShell>
  );
}
