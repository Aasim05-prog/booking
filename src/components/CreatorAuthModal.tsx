import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  AlertTriangleIcon,
  AppleLogo,
  GoogleLogo,
  MailIcon,
  SmartphoneIcon,
} from "./Icons";
import { ModalShell } from "./ModalShell";

export type AuthMethod = "email" | "mobile";

interface CreatorAuthModalProps {
  authMethod: AuthMethod;
  inputValue: string;
  errorMessage?: string | null;
  onAuthMethodChange: (method: AuthMethod) => void;
  onInputChange: (value: string) => void;
  onClearError?: () => void;
  onContinue: () => void;
  onClose: () => void;
}

export function CreatorAuthModal({
  authMethod,
  inputValue,
  errorMessage = null,
  onAuthMethodChange,
  onInputChange,
  onClearError,
  onContinue,
  onClose,
}: CreatorAuthModalProps) {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const hasValue = inputValue.trim().length > 0;
  const hasError = Boolean(errorMessage);
  const isMobile = authMethod === "mobile";

  useEffect(() => {
    setSocialNotice(null);
  }, [inputValue, authMethod]);

  const handleToggleMethod = () => {
    onAuthMethodChange(isMobile ? "email" : "mobile");
    onInputChange("");
    onClearError?.();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!hasValue) return;
    onContinue();
  };

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="creator-auth-title"
      className="pt-8 text-center"
    >
      {/* Top Checkerboard Avatar Placeholder */}
      <div
        className="w-14 h-14 mx-auto rounded-full avatar-checkerboard"
        aria-hidden="true"
      />

      {/* Header */}
      <h2
        id="creator-auth-title"
        className="mt-4 text-[18px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Welcome to Creators.app
      </h2>
      <p className="mt-1 text-[13px] text-[#71717a]">
        Please sign in or sign up below.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-6 text-left">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="creator-auth-input"
            className="text-[12.5px] font-semibold text-[#18181b]"
          >
            {isMobile ? "Mobile number" : "Email"}
          </label>

          <button
            type="button"
            onClick={handleToggleMethod}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#3f3f46] hover:text-[#18181b] transition-colors cursor-pointer"
          >
            {isMobile ? (
              <>
                <MailIcon className="w-3.5 h-3.5 text-[#52525b]" />
                <span>Use Email</span>
              </>
            ) : (
              <>
                <SmartphoneIcon className="w-3.5 h-3.5 text-[#52525b]" />
                <span>Use Mobile Number</span>
              </>
            )}
          </button>
        </div>

        <input
          id="creator-auth-input"
          type={isMobile ? "tel" : "email"}
          value={inputValue}
          onChange={(e) => {
            onInputChange(e.target.value);
            onClearError?.();
          }}
          placeholder={isMobile ? "+91 00000 00000" : "you@email.com"}
          autoComplete={isMobile ? "tel" : "email"}
          aria-invalid={hasError || undefined}
          className={`w-full h-[42px] px-3.5 rounded-[8px] border bg-white text-[13px] text-[#18181b] placeholder:text-[#a1a1aa] focus:outline-none transition-colors ${
            hasError
              ? "border-[#b91c1c] focus:border-[#b91c1c]"
              : "border-[#e4e4e7] focus:border-[#18181b]"
          }`}
        />

        {hasError && (
          <p
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-[11px] text-[#b91c1c]"
          >
            <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMessage}</span>
          </p>
        )}

        <motion.button
          type="submit"
          disabled={!hasValue}
          animate={{
            backgroundColor: hasValue ? "#18181b" : "#e4e4e7",
            color: hasValue ? "#ffffff" : "#a1a1aa",
          }}
          whileHover={hasValue ? { backgroundColor: "#27272a" } : undefined}
          whileTap={hasValue ? { scale: 0.99 } : undefined}
          transition={{ duration: 0.18 }}
          className={`mt-3 w-full h-[42px] rounded-[8px] text-[13px] font-medium flex items-center justify-center ${
            hasValue ? "cursor-pointer" : "cursor-not-allowed"
          }`}
        >
          {isMobile ? "Send Code" : "Continue with Email"}
        </motion.button>
      </form>

      {!isMobile && (
        <>
          <div className="my-5 border-t border-[#f0f0f2]" />

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() =>
                setSocialNotice("Continuing with Google authentication...")
              }
              className="w-full h-[40px] rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] hover:bg-[#f4f4f5] text-[13px] font-medium text-[#18181b] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <GoogleLogo className="w-4 h-4" />
              <span>Sign in with Google</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setSocialNotice("Continuing with Apple authentication...")
              }
              className="w-full h-[40px] rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] hover:bg-[#f4f4f5] text-[13px] font-medium text-[#18181b] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <AppleLogo className="w-3.5 h-4 text-[#000000]" />
              <span>Sign in with Apple</span>
            </button>
          </div>

          {socialNotice && (
            <p className="mt-3 text-[12px] text-neutral-600 bg-neutral-50 border border-neutral-200 rounded-[6px] px-3 py-2 text-center">
              {socialNotice}
            </p>
          )}
        </>
      )}
    </ModalShell>
  );
}
