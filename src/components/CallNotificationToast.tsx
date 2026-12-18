import { motion } from "motion/react";
import { CloseIcon } from "./DashboardIcons";

export type CallNotificationVariant = "upcoming-10m" | "live-now";

interface CallNotificationToastProps {
  variant: CallNotificationVariant;
  onDismiss: () => void;
  onSecondaryAction: () => void;
  onPrimaryAction: () => void;
}

export function CallNotificationToast({
  variant,
  onDismiss,
  onSecondaryAction,
  onPrimaryAction,
}: CallNotificationToastProps) {
  const isLive = variant === "live-now";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      className="fixed top-5 right-5 z-50 w-[calc(100vw-40px)] max-w-[336px] rounded-[12px] border border-[#e4e4e7] bg-white p-3.5 shadow-[0_14px_36px_rgba(0,0,0,0.12)] text-left"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-full bg-[#f4f4f5] text-[#52525b] text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
            K
          </span>
          <div className="min-w-0">
            <p
              className={`text-[9px] font-semibold tracking-[0.06em] uppercase ${
                isLive ? "text-[#dc2626]" : "text-[#71717a]"
              }`}
            >
              {isLive ? "● LIVE NOW" : "STARTS IN 10 MIN"}
            </p>
            <p className="mt-0.5 text-[12px] font-semibold leading-[1.3] text-[#18181b]">
              {isLive
                ? "Kabir is waiting — your call has started"
                : "Your call with Kabir is coming up"}
            </p>
            <p className="mt-0.5 text-[10.5px] text-[#71717a]">
              Kabir Singh · Video · 30 min
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close notification"
          className="text-[#71717a] hover:text-[#18181b] p-0.5 shrink-0 cursor-pointer"
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onSecondaryAction}
          className="h-[32px] rounded-[7px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[11px] font-medium text-[#18181b] transition-colors cursor-pointer"
        >
          {isLive ? "Dismiss" : "Remind me in 5 min"}
        </button>
        <button
          type="button"
          onClick={onPrimaryAction}
          className={`h-[32px] rounded-[7px] text-white text-[11px] font-medium transition-colors cursor-pointer ${
            isLive
              ? "bg-[#dc4444] hover:bg-[#c53535]"
              : "bg-[#18181b] hover:bg-[#27272a]"
          }`}
        >
          {isLive ? "📹 Join now" : "📹 Open lobby"}
        </button>
      </div>
    </motion.div>
  );
}
