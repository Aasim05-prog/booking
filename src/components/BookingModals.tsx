import { useState } from "react";
import { motion } from "motion/react";
import { CalendarIcon, CloseIcon, WalletIcon } from "./DashboardIcons";
import type { BookingRequest } from "./BookingsDashboardPage";

interface RequestDetailsDrawerProps {
  request: BookingRequest;
  onClose: () => void;
  onDecline: () => void;
  onAccept: () => void;
}

export function RequestDetailsDrawer({
  request,
  onClose,
  onDecline,
  onAccept,
}: RequestDetailsDrawerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/35 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-request-title"
    >
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] h-full bg-white shadow-2xl border-l border-[#e4e4e7] flex flex-col justify-between"
      >
        {/* Top Section */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-5 border-b border-[#f0f0f2]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-[#f4f4f5] text-[#52525b] text-[13px] font-semibold flex items-center justify-center shrink-0">
                  {request.initial}
                </span>
                <div className="min-w-0">
                  <h2
                    id="drawer-request-title"
                    className="text-[14px] font-semibold text-[#18181b] truncate"
                  >
                    {request.name}
                  </h2>
                  <p className="text-[11px] text-[#71717a] truncate">
                    {request.handle} · {request.memberSince ?? "Fan since Aug 2026"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="text-[#71717a] hover:text-[#18181b] p-1 cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-[5px] bg-[#f4f4f5] text-[10.5px] font-medium text-[#52525b]">
                {request.historyLabel}
              </span>
              <span className="px-2 py-0.5 rounded-[5px] bg-[#fef3c7]/80 text-[10.5px] font-medium text-[#b45309]">
                ◷ {request.respondIn}
              </span>
            </div>
          </div>

          <div className="p-5 space-y-4">
            {/* Call */}
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#f4f4f5] text-[#52525b] flex items-center justify-center text-[12px] shrink-0">
                {request.callType === "Video" ? "📹" : "📞"}
              </span>
              <div>
                <p className="text-[10.5px] text-[#71717a]">Call</p>
                <p className="text-[12px] font-semibold text-[#18181b]">
                  {request.callType} call · {request.duration}
                </p>
              </div>
            </div>

            {/* When */}
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#f4f4f5] text-[#52525b] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-[10.5px] text-[#71717a]">When</p>
                <p className="text-[12px] font-semibold text-[#18181b]">
                  {request.dateTime} IST
                </p>
                {request.slotNotice && (
                  <p className="mt-0.5 text-[10.5px] text-[#71717a]">
                    {request.slotNotice}
                  </p>
                )}
              </div>
            </div>

            {/* Payment */}
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#f4f4f5] text-[#52525b] flex items-center justify-center shrink-0">
                <WalletIcon className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-[10.5px] text-[#71717a]">Payment</p>
                <p className="text-[12px] font-semibold text-[#18181b]">
                  {request.price} paid
                </p>
                <p className="mt-0.5 text-[10.5px] leading-[1.4] text-[#71717a]">
                  Held safely until you accept. Refunded to{" "}
                  {request.name.split(" ")[0]} automatically if you decline.
                </p>
              </div>
            </div>

            {/* Message Card */}
            <div className="rounded-[10px] bg-[#f7f7f8] p-3.5">
              <p className="text-[10.5px] font-medium text-[#71717a]">
                Message from {request.name.split(" ")[0]}
              </p>
              <p className="mt-1.5 text-[11.5px] leading-[1.5] text-[#18181b]">
                "{request.fullMessage ?? request.quote}"
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#f0f0f2] flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={onDecline}
            className="px-4 py-2 rounded-[8px] border border-[#fca5a5] bg-white hover:bg-[#fef2f2] text-[#dc2626] text-[12px] font-medium transition-colors cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="px-4 py-2 rounded-[8px] bg-[#18181b] hover:bg-[#27272a] text-white text-[12px] font-medium transition-colors cursor-pointer"
          >
            Accept
          </button>
        </div>
      </motion.aside>
    </motion.div>
  );
}

interface DeclineRequestModalProps {
  request: BookingRequest;
  onCancel: () => void;
  onConfirmDecline: (reason: string, note: string, sendLink: boolean) => void;
}

const DECLINE_REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
] as const;

export function DeclineRequestModal({
  request,
  onCancel,
  onConfirmDecline,
}: DeclineRequestModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>(
    DECLINE_REASONS[0],
  );
  const [note, setNote] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);

  const firstName = request.name.split(" ")[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onCancel}
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="decline-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-[14px] bg-white p-6 shadow-2xl border border-[#e4e4e7] text-left"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="decline-modal-title"
              className="text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]"
            >
              Decline {firstName}'s request?
            </h2>
            <p className="mt-0.5 text-[11px] text-[#71717a]">
              {request.dateTime.split("–")[0].trim()} · {request.callType} ·{" "}
              {request.duration} · {request.price}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="text-[#71717a] hover:text-[#18181b] p-1 cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Reason Chips */}
        <div className="mt-4">
          <p className="text-[11.5px] font-semibold text-[#18181b]">Reason</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DECLINE_REASONS.map((reason) => {
              const active = selectedReason === reason;
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setSelectedReason(reason)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#18181b] text-white"
                      : "bg-white border border-[#e4e4e7] text-[#3f3f46] hover:border-[#18181b]"
                  }`}
                >
                  {reason}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Note */}
        <div className="mt-4">
          <label
            htmlFor="decline-message"
            className="block text-[11.5px] font-semibold text-[#18181b]"
          >
            Message for {firstName}{" "}
            <span className="font-normal text-[#8a8a90]">(optional)</span>
          </label>
          <p className="mt-0.5 text-[10.5px] text-[#71717a]">
            {firstName} will see this. A short note on why helps.
          </p>
          <div className="mt-2 relative">
            <textarea
              id="decline-message"
              rows={3}
              maxLength={300}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`e.g. "So sorry ${firstName}, I'm travelling that day — would love to chat another time!"`}
              className="w-full rounded-[8px] border border-[#18181b] bg-white p-3 pb-6 text-[11.5px] text-[#18181b] placeholder:text-[#a1a1aa] focus:outline-none resize-none"
            />
            <span className="absolute right-3 bottom-2 text-[10px] text-[#8a8a90]">
              {note.length} / 300
            </span>
          </div>
        </div>

        {/* Send Booking Link Checkbox */}
        <button
          type="button"
          onClick={() => setSendBookingLink((prev) => !prev)}
          className="mt-3.5 flex items-start gap-2.5 text-left cursor-pointer"
        >
          <span
            className={`mt-0.5 w-4 h-4 rounded-[4px] flex items-center justify-center text-[10px] border shrink-0 ${
              sendBookingLink
                ? "bg-[#18181b] border-[#18181b] text-white"
                : "bg-white border-[#d4d4d8] text-transparent"
            }`}
          >
            ✓
          </span>
          <div>
            <p className="text-[11.5px] font-medium text-[#18181b]">
              Send my booking link so {firstName} can pick another time
            </p>
            <p className="text-[10.5px] text-[#71717a]">
              They'll see your open times for the next 30 days.
            </p>
          </div>
        </button>

        {/* Refund Notice */}
        <div className="mt-3.5 rounded-[8px] bg-[#f4f4f5] px-3 py-2.5 flex items-center gap-2 text-[10.5px] text-[#52525b]">
          <WalletIcon className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
          <span>
            {firstName} gets her {request.price} back automatically. The slot
            opens up for others.
          </span>
        </div>

        {/* Footer Buttons */}
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-[8px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[12px] font-medium text-[#18181b] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() =>
              onConfirmDecline(selectedReason, note, sendBookingLink)
            }
            className="px-4 py-2 rounded-[8px] bg-[#dc4444] hover:bg-[#c53535] text-white text-[12px] font-semibold cursor-pointer"
          >
            Decline request
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
