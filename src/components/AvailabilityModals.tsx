import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { AlertTriangleIcon } from "./Icons";
import { CalendarIcon, ChevronRightIcon, CloseIcon } from "./DashboardIcons";

export interface DayScheduleItem {
  day: string;
  enabled: boolean;
  slots: string[];
}

interface CopyHoursPopoverProps {
  sourceIndex: number;
  days: DayScheduleItem[];
  onCancel: () => void;
  onApply: (targetIndices: number[]) => void;
}

const SHORT_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function CopyHoursPopover({
  sourceIndex,
  days,
  onCancel,
  onApply,
}: CopyHoursPopoverProps) {
  const source = days[sourceIndex];
  const sourceSignature = source.slots.join("|");

  const otherIndices = days
    .map((_, idx) => idx)
    .filter((idx) => idx !== sourceIndex);

  const matchingIndices = otherIndices.filter(
    (idx) =>
      days[idx].enabled && days[idx].slots.join("|") === sourceSignature,
  );

  const [selected, setSelected] = useState<number[]>(() => {
    const initial = otherIndices.filter((idx) => {
      const target = days[idx];
      if (!target.enabled) return false;
      if (target.slots.join("|") === sourceSignature) return false;
      // Default select weekdays or the next available non-matching day
      return idx <= 4 || matchingIndices.length > 0;
    });
    if (initial.length > 0) return initial;
    return otherIndices.filter(
      (idx) =>
        days[idx].slots.join("|") !== sourceSignature && days[idx].day !== "Sunday",
    );
  });

  useEffect(() => {
    const nextDefault = otherIndices.filter((idx) => {
      const target = days[idx];
      if (!target.enabled) return false;
      if (target.slots.join("|") === sourceSignature) return false;
      return idx <= 4 || matchingIndices.length > 0;
    });
    setSelected(nextDefault);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceIndex]);

  const toggleTarget = (idx: number) => {
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const matchingLabels = matchingIndices.map((idx) => SHORT_DAYS[idx]);
  const matchingSummary =
    matchingLabels.length > 1
      ? `${matchingLabels.slice(0, -1).join(", ")} and ${matchingLabels[matchingLabels.length - 1]}`
      : matchingLabels[0] ?? "";

  const ctaLabel =
    selected.length === 1
      ? `Copy to ${days[selected[0]].day}`
      : `Copy to ${selected.length} days`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 4 }}
      transition={{ duration: 0.16 }}
      className="w-[242px] rounded-[12px] border border-[#e4e4e7] bg-white p-4 shadow-[0_16px_40px_rgba(0,0,0,0.14)] text-left"
    >
      <p className="text-[12px] font-semibold text-[#18181b]">
        Copy {source.day}'s hours to
      </p>
      <p className="mt-0.5 text-[10px] text-[#71717a] truncate">
        {source.slots.length > 0 ? source.slots.join(", ") : "Unavailable"}
      </p>

      {matchingIndices.length > 0 && (
        <div className="mt-2.5 rounded-[7px] bg-[#f4f4f5] px-2.5 py-2 text-[10px] leading-[1.35] text-[#52525b]">
          {matchingSummary} already have these hours — nothing to copy there.
        </div>
      )}

      <div className="mt-3 space-y-2">
        {otherIndices.map((idx) => {
          const item = days[idx];
          const isSameHours =
            item.enabled && item.slots.join("|") === sourceSignature;
          const isChecked = isSameHours || selected.includes(idx);

          return (
            <button
              key={item.day}
              type="button"
              disabled={isSameHours}
              onClick={() => toggleTarget(idx)}
              className={`w-full flex items-center justify-between text-[11.5px] ${
                isSameHours ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className={`w-3.5 h-3.5 rounded-[4px] border flex items-center justify-center text-[9px] ${
                    isSameHours
                      ? "bg-[#e4e4e7] border-[#e4e4e7] text-[#a1a1aa]"
                      : isChecked
                        ? "bg-[#18181b] border-[#18181b] text-white"
                        : "bg-white border-[#d4d4d8] text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span
                  className={
                    isSameHours
                      ? "text-[#a1a1aa]"
                      : item.enabled
                        ? "text-[#18181b]"
                        : "text-[#71717a]"
                  }
                >
                  {item.day}
                </span>
              </span>

              {isSameHours ? (
                <span className="text-[10px] text-[#a1a1aa]">Same hours</span>
              ) : !item.enabled ? (
                <span className="text-[10px] text-[#8a8a90]">Turns it on</span>
              ) : null}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-[9.5px] text-[#8a8a90]">
        Replaces the hours on the days you pick.
      </p>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1.5 rounded-[7px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[11px] font-medium text-[#18181b] cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={selected.length === 0}
          onClick={() => onApply(selected)}
          className={`px-3 py-1.5 rounded-[7px] text-[11px] font-medium ${
            selected.length > 0
              ? "bg-[#18181b] hover:bg-[#27272a] text-white cursor-pointer"
              : "bg-[#e4e4e7] text-[#a1a1aa] cursor-not-allowed"
          }`}
        >
          {ctaLabel}
        </button>
      </div>
    </motion.div>
  );
}

interface UnsavedChangesModalProps {
  mode: "leave" | "switch-tab";
  onDiscard: () => void;
  onSaveAndContinue: () => void;
  onStay: () => void;
}

export function UnsavedChangesModal({
  mode,
  onDiscard,
  onSaveAndContinue,
  onStay,
}: UnsavedChangesModalProps) {
  const isSwitchTab = mode === "switch-tab";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onClick={onStay}
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unsaved-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-[14px] bg-white p-6 shadow-2xl border border-[#e4e4e7] text-center"
      >
        <h2
          id="unsaved-modal-title"
          className="text-[15.5px] font-semibold tracking-[-0.01em] text-[#18181b]"
        >
          Save changes to availability?
        </h2>
        <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#71717a]">
          {isSwitchTab
            ? "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
            : "You changed your weekly hours. If you leave now, these changes won't be saved."}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onDiscard}
            className="h-[38px] rounded-[8px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[12px] font-medium text-[#18181b] cursor-pointer"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={onSaveAndContinue}
            className="h-[38px] rounded-[8px] bg-[#18181b] hover:bg-[#27272a] text-white text-[12px] font-medium cursor-pointer"
          >
            {isSwitchTab ? "Save availability" : "Save and leave"}
          </button>
        </div>

        <button
          type="button"
          onClick={onStay}
          className="mt-3 text-[11.5px] font-semibold text-[#18181b] hover:underline cursor-pointer"
        >
          {isSwitchTab ? "Stay on Availability" : "Keep editing"}
        </button>
      </motion.div>
    </motion.div>
  );
}

interface AddUnavailableDaysModalProps {
  onCancel: () => void;
  onConfirm: (startDay: number, endDay: number, note: string) => void;
}

const WEEKDAYS_HEADER = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
// October 2026 starts on Thursday -> 3 leading empty cells (Mo, Tu, We)
const OCT_2026_LEADING_BLANKS = 3;
const OCT_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const ALREADY_BLOCKED_DAYS = new Set([15, 16, 17, 18]);

export function AddUnavailableDaysModal({
  onCancel,
  onConfirm,
}: AddUnavailableDaysModalProps) {
  const [rangeStart, setRangeStart] = useState(20);
  const [rangeEnd, setRangeEnd] = useState(22);
  const [note, setNote] = useState("Goa shoot");

  const handleDayClick = (day: number) => {
    if (ALREADY_BLOCKED_DAYS.has(day)) return;
    if (rangeStart !== rangeEnd) {
      setRangeStart(day);
      setRangeEnd(day);
    } else if (day < rangeStart) {
      setRangeEnd(rangeStart);
      setRangeStart(day);
    } else {
      setRangeEnd(day);
    }
  };

  const dayCount = rangeEnd - rangeStart + 1;
  const formatDayLabel = (day: number) => {
    const weekdayNames = ["Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue"];
    return `${weekdayNames[(day - 1) % 7]}, Oct ${day}`;
  };

  const hasConflict = rangeStart <= 22 && rangeEnd >= 21;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onClick={onCancel}
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-unavail-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] max-h-[92vh] overflow-y-auto rounded-[14px] bg-white p-6 shadow-2xl border border-[#e4e4e7] text-left"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="add-unavail-title"
              className="text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]"
            >
              Add unavailable days
            </h2>
            <p className="mt-0.5 text-[11px] text-[#71717a]">
              Pick the days you're not available. No one can book you on these
              days.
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

        {/* Calendar Card */}
        <div className="mt-4 rounded-[10px] border border-[#e4e4e7] p-3.5">
          <div className="flex items-center justify-between text-[12px] font-semibold text-[#18181b] mb-3">
            <span className="text-[#a1a1aa] px-1">‹</span>
            <span>October 2026</span>
            <ChevronRightIcon className="w-3.5 h-3.5 text-[#52525b]" />
          </div>

          <div className="grid grid-cols-7 text-center text-[10px] font-medium text-[#8a8a90] mb-1.5">
            {WEEKDAYS_HEADER.map((d) => (
              <span key={d} className="py-1">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center text-[11.5px]">
            {Array.from({ length: OCT_2026_LEADING_BLANKS }).map((_, idx) => (
              <span key={`blank-${idx}`} />
            ))}
            {OCT_2026_DAYS.map((day) => {
              const isBlocked = ALREADY_BLOCKED_DAYS.has(day);
              const isStart = day === rangeStart;
              const isEnd = day === rangeEnd;
              const isInRange = day > rangeStart && day < rangeEnd;

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isBlocked}
                  onClick={() => handleDayClick(day)}
                  className={`h-[30px] text-[11.5px] font-medium transition-colors ${
                    isBlocked
                      ? "text-[#d4d4d8] cursor-not-allowed"
                      : isStart || isEnd
                        ? `bg-[#18181b] text-white cursor-pointer ${
                            isStart && isEnd
                              ? "rounded-[6px]"
                              : isStart
                                ? "rounded-l-[6px]"
                                : "rounded-r-[6px]"
                          }`
                        : isInRange
                          ? "bg-[#e4e4e7] text-[#18181b] cursor-pointer"
                          : "text-[#18181b] hover:bg-[#f4f4f5] rounded-[6px] cursor-pointer"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <p className="mt-2.5 text-[9.5px] text-[#8a8a90]">
            Oct 15–18 is already unavailable (Travelling)
          </p>
        </div>

        {/* Selected Range Summary */}
        <div className="mt-3 rounded-[8px] bg-[#f4f4f5] px-3 py-2 flex items-center gap-2 text-[11px] font-medium text-[#18181b]">
          <CalendarIcon className="w-3.5 h-3.5 text-[#52525b] shrink-0" />
          <span>
            {formatDayLabel(rangeStart)}
            {rangeEnd !== rangeStart ? ` – ${formatDayLabel(rangeEnd)}` : ""} ·{" "}
            {dayCount} {dayCount === 1 ? "day" : "days"} unavailable
          </span>
        </div>

        {/* Note */}
        <div className="mt-3.5">
          <label
            htmlFor="unavail-note"
            className="block text-[11px] font-semibold text-[#18181b] mb-1.5"
          >
            Note for yourself{" "}
            <span className="font-normal text-[#8a8a90]">(optional)</span>
          </label>
          <input
            id="unavail-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Goa shoot"
            className="w-full h-[38px] px-3 rounded-[8px] border border-[#e4e4e7] bg-white text-[12px] text-[#18181b] focus:outline-none focus:border-[#18181b]"
          />
        </div>

        {/* Booked Calls Warning */}
        {hasConflict && (
          <div className="mt-3.5 rounded-[10px] bg-[#fef3c7]/55 border border-[#fde68a] p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#b45309]">
              <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
              <span>2 booked calls fall on these days</span>
            </p>
            <div className="mt-2 space-y-1 text-[10.5px] text-[#78350f]">
              <p>
                <span className="font-semibold">Ananya Rao</span>{" "}
                <span className="text-[#92400e]">
                  Wed, Oct 21 · 6:00 PM · Voice
                </span>
              </p>
              <p>
                <span className="font-semibold">Mamaearth</span>{" "}
                <span className="text-[#92400e]">
                  Thu, Oct 22 · 2:00 PM · Video
                </span>
              </p>
            </div>
            <p className="mt-2 text-[10px] leading-[1.4] text-[#b45309]">
              These calls stay booked. If you can't make one, cancel it from
              Upcoming — they'll get your booking link to pick another time.
            </p>
          </div>
        )}

        {/* Footer */}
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
            onClick={() => onConfirm(rangeStart, rangeEnd, note)}
            className="px-4 py-2 rounded-[8px] bg-[#18181b] hover:bg-[#27272a] text-white text-[12px] font-medium cursor-pointer"
          >
            Add unavailable days
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
