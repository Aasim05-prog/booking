import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AddUnavailableDaysModal,
  CopyHoursPopover,
  UnsavedChangesModal,
  type DayScheduleItem,
} from "./AvailabilityModals";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  ChevronDownIcon,
  CloseIcon,
  GlobeIcon,
  ShieldIcon,
} from "./DashboardIcons";
import { DashboardLayout } from "./DashboardLayout";
import { ArrowLeftIcon, PlusIcon } from "./Icons";

export type AvailabilityModalPreset =
  | "none"
  | "c26-copy"
  | "c26b-match"
  | "c27-unavail"
  | "c41-leave"
  | "c42-tab";

interface AvailabilityPageProps {
  username: string;
  initialSaveState?: "idle" | "saving" | "saved";
  initialInlineEdit?: boolean;
  initialModalPreset?: AvailabilityModalPreset;
  onBackToBookings: () => void;
  onOpenWebsitePreview: () => void;
  onAvailabilitySaved: () => void;
}

interface UnavailableRange {
  id: string;
  month: string;
  dates: string;
  title: string;
  subtitle: string;
}

const INITIAL_DAYS: DayScheduleItem[] = [
  { day: "Monday", enabled: true, slots: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"] },
  { day: "Tuesday", enabled: true, slots: ["10:00 AM – 1:00 PM", "2:00 – 6:00 PM"] },
  { day: "Wednesday", enabled: true, slots: ["10:00 AM – 6:00 PM"] },
  { day: "Thursday", enabled: true, slots: ["11:00 AM – 1:00 PM", "2:00 – 6:00 PM"] },
  { day: "Friday", enabled: true, slots: ["10:00 AM – 4:00 PM"] },
  { day: "Saturday", enabled: true, slots: ["11:00 AM – 2:00 PM"] },
  { day: "Sunday", enabled: false, slots: [] },
];

const MATCHING_WEEKDAY_DAYS: DayScheduleItem[] = [
  { day: "Monday", enabled: true, slots: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"] },
  { day: "Tuesday", enabled: true, slots: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"] },
  { day: "Wednesday", enabled: true, slots: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"] },
  { day: "Thursday", enabled: true, slots: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"] },
  { day: "Friday", enabled: true, slots: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"] },
  { day: "Saturday", enabled: true, slots: ["11:00 AM – 2:00 PM"] },
  { day: "Sunday", enabled: false, slots: [] },
];

const INITIAL_UNAVAILABLE: UnavailableRange[] = [
  {
    id: "oct-15",
    month: "OCT",
    dates: "15–18",
    title: "Travelling",
    subtitle: "Unavailable all day",
  },
];

const TIMEZONES = [
  "Asia/Kolkata (IST)",
  "America/New_York (EST)",
  "Europe/London (GMT)",
] as const;

const START_TIME_OPTIONS = [
  { label: "6:00 PM", inUse: true },
  { label: "6:30 PM", inUse: false },
  { label: "7:00 PM", inUse: false },
  { label: "7:30 PM", inUse: false },
  { label: "8:00 PM", inUse: false },
  { label: "8:30 PM", inUse: false },
] as const;

const END_TIME_OPTIONS = [
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
] as const;

export function AvailabilityPage({
  username,
  initialSaveState = "idle",
  initialInlineEdit = false,
  initialModalPreset = "none",
  onBackToBookings,
  onOpenWebsitePreview,
  onAvailabilitySaved,
}: AvailabilityPageProps) {
  const [activeTab, setActiveTab] = useState<"availability" | "pricing">(
    "availability",
  );
  const [timezone, setTimezone] = useState<string>(TIMEZONES[0]);
  const [days, setDays] = useState<DayScheduleItem[]>(INITIAL_DAYS);
  const [unavailableDays, setUnavailableDays] =
    useState<UnavailableRange[]>(INITIAL_UNAVAILABLE);
  const [breakTime, setBreakTime] = useState("15 min");
  const [noticeTime, setNoticeTime] = useState("24 hours");
  const [bookAhead, setBookAhead] = useState("30 days ahead");
  const [isDirty, setIsDirty] = useState(false);
  const [savePhase, setSavePhase] = useState<"idle" | "saving" | "saved">(
    initialSaveState,
  );
  const [copiedLink, setCopiedLink] = useState(false);

  // Pricing tab state
  const [videoPrice, setVideoPrice] = useState("1500");
  const [voicePrice, setVoicePrice] = useState("800");
  const [brandPrice, setBrandPrice] = useState("5000");

  // C25 inline add-hours editor state
  const [editingDayIndex, setEditingDayIndex] = useState<number | null>(
    initialInlineEdit ? 0 : null,
  );
  const [draftStart, setDraftStart] = useState("7:00 PM");
  const [draftEnd, setDraftEnd] = useState("9:00 PM");
  const [startMenuOpen, setStartMenuOpen] = useState(initialInlineEdit);

  // C26 / C26b Copy hours popover
  const [copySourceIndex, setCopySourceIndex] = useState<number | null>(null);

  // C27 Add unavailable days modal
  const [showAddUnavailModal, setShowAddUnavailModal] = useState(false);

  // C41 / C42 Unsaved changes modal
  const [unsavedModalMode, setUnsavedModalMode] = useState<
    "leave" | "switch-tab" | null
  >(null);

  useEffect(() => {
    setSavePhase(initialSaveState);
  }, [initialSaveState]);

  useEffect(() => {
    if (initialInlineEdit) {
      setEditingDayIndex(0);
      setDraftStart("7:00 PM");
      setDraftEnd("9:00 PM");
      setStartMenuOpen(true);
      setIsDirty(true);
    } else {
      setEditingDayIndex(null);
      setStartMenuOpen(false);
    }
  }, [initialInlineEdit]);

  useEffect(() => {
    setActiveTab("availability");
    if (initialModalPreset === "c26-copy") {
      setDays(INITIAL_DAYS);
      setCopySourceIndex(0);
      setShowAddUnavailModal(false);
      setUnsavedModalMode(null);
      setIsDirty(true);
    } else if (initialModalPreset === "c26b-match") {
      setDays(MATCHING_WEEKDAY_DAYS);
      setCopySourceIndex(1);
      setShowAddUnavailModal(false);
      setUnsavedModalMode(null);
      setIsDirty(true);
    } else if (initialModalPreset === "c27-unavail") {
      setDays(INITIAL_DAYS);
      setCopySourceIndex(null);
      setShowAddUnavailModal(true);
      setUnsavedModalMode(null);
      setIsDirty(true);
    } else if (initialModalPreset === "c41-leave") {
      setDays(INITIAL_DAYS);
      setCopySourceIndex(null);
      setShowAddUnavailModal(false);
      setUnsavedModalMode("leave");
      setIsDirty(true);
    } else if (initialModalPreset === "c42-tab") {
      setDays(INITIAL_DAYS);
      setCopySourceIndex(null);
      setShowAddUnavailModal(false);
      setUnsavedModalMode("switch-tab");
      setIsDirty(true);
    } else {
      setCopySourceIndex(null);
      setShowAddUnavailModal(false);
      setUnsavedModalMode(null);
      if (!initialInlineEdit) {
        setIsDirty(false);
      }
    }
  }, [initialModalPreset, initialInlineEdit]);

  const markDirty = () => {
    setIsDirty(true);
    if (savePhase === "saved") setSavePhase("idle");
  };

  const toggleDay = (index: number) => {
    setDays((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? {
              ...item,
              enabled: !item.enabled,
              slots:
                !item.enabled && item.slots.length === 0
                  ? ["10:00 AM – 2:00 PM"]
                  : item.slots,
            }
          : item,
      ),
    );
    markDirty();
  };

  const openInlineEditor = (index: number) => {
    setCopySourceIndex(null);
    setEditingDayIndex(index);
    setDraftStart("7:00 PM");
    setDraftEnd("9:00 PM");
    setStartMenuOpen(true);
    markDirty();
  };

  const confirmInlineSlot = (index: number) => {
    const newSlot = `${draftStart} – ${draftEnd}`;
    setDays((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? { ...item, enabled: true, slots: [...item.slots, newSlot] }
          : item,
      ),
    );
    setEditingDayIndex(null);
    setStartMenuOpen(false);
    markDirty();
  };

  const cancelInlineSlot = () => {
    setEditingDayIndex(null);
    setStartMenuOpen(false);
  };

  const applyCopyToDays = (sourceIndex: number, targetIndices: number[]) => {
    const sourceSlots = days[sourceIndex].slots;
    const targetSet = new Set(targetIndices);
    setDays((prev) =>
      prev.map((item, idx) =>
        targetSet.has(idx)
          ? { ...item, enabled: true, slots: [...sourceSlots] }
          : item,
      ),
    );
    setCopySourceIndex(null);
    markDirty();
  };

  const handleConfirmUnavailable = (
    startDay: number,
    endDay: number,
    note: string,
  ) => {
    const datesLabel =
      startDay === endDay ? `${startDay}` : `${startDay}–${endDay}`;
    setUnavailableDays((prev) => [
      ...prev,
      {
        id: `oct-${startDay}-${Date.now()}`,
        month: "OCT",
        dates: datesLabel,
        title: note.trim() || "Unavailable",
        subtitle: "Unavailable all day",
      },
    ]);
    setShowAddUnavailModal(false);
    markDirty();
  };

  const removeUnavailableDay = (id: string) => {
    setUnavailableDays((prev) => prev.filter((item) => item.id !== id));
    markDirty();
  };

  const resetRules = () => {
    setBreakTime("15 min");
    setNoticeTime("24 hours");
    setBookAhead("30 days ahead");
    markDirty();
  };

  const handleSave = (afterSave?: () => void) => {
    if ((!isDirty && !afterSave) || savePhase === "saving") return;
    setSavePhase("saving");
    setEditingDayIndex(null);
    setStartMenuOpen(false);
    setCopySourceIndex(null);
    window.setTimeout(() => {
      setIsDirty(false);
      setSavePhase("saved");
      onAvailabilitySaved();
      afterSave?.();
    }, 650);
  };

  const handleBackClick = () => {
    if (isDirty) {
      setUnsavedModalMode("leave");
      return;
    }
    onBackToBookings();
  };

  const handleTabSwitch = (nextTab: "availability" | "pricing") => {
    if (nextTab === activeTab) return;
    if (activeTab === "availability" && nextTab === "pricing" && isDirty) {
      setUnsavedModalMode("switch-tab");
      return;
    }
    setActiveTab(nextTab);
  };

  const handleCopyBookingUrl = () => {
    navigator.clipboard?.writeText("https://creator.link/aisha").catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const isSaving = savePhase === "saving";
  const showSavedToast = savePhase === "saved";
  const showPricingTabHeader =
    initialModalPreset === "c41-leave" ||
    initialModalPreset === "c42-tab" ||
    initialModalPreset === "c27-unavail" ||
    activeTab === "pricing";

  return (
    <DashboardLayout
      username={username}
      activeNav="bookings"
      onOpenWebsitePreview={onOpenWebsitePreview}
    >
      <div className="max-w-[1040px] px-6 sm:px-9 pt-6 pb-24 relative">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={handleBackClick}
          className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#52525b] hover:text-[#18181b] transition-colors cursor-pointer"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Bookings</span>
        </button>

        {/* Page Title & Controls */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#18181b]">
              {showPricingTabHeader ? "Availability & pricing" : "Availability"}
            </h1>
            <p className="mt-0.5 text-[12.5px] text-[#71717a]">
              Set when people can book you, and what your calls cost.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative">
              <GlobeIcon className="w-3.5 h-3.5 text-[#52525b] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={timezone}
                onChange={(e) => {
                  setTimezone(e.target.value);
                  markDirty();
                }}
                aria-label="Timezone"
                className="appearance-none h-[36px] pl-8 pr-8 rounded-[8px] border border-[#e4e4e7] bg-white text-[12px] font-medium text-[#18181b] focus:outline-none focus:border-[#18181b] cursor-pointer"
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="w-3.5 h-3.5 text-[#71717a] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <motion.button
              type="button"
              disabled={!isDirty && !isSaving}
              onClick={() => handleSave()}
              animate={{
                backgroundColor: isSaving || isDirty ? "#18181b" : "#e4e4e7",
                color: isSaving || isDirty ? "#ffffff" : "#a1a1aa",
              }}
              transition={{ duration: 0.16 }}
              className={`h-[36px] px-4 rounded-[8px] text-[12px] font-medium ${
                isDirty && !isSaving ? "cursor-pointer" : "cursor-not-allowed"
              }`}
            >
              {isSaving ? "Saving..." : "Save availability"}
            </motion.button>
          </div>
        </div>

        {/* Availability | Pricing Segmented Tabs */}
        <div className="mt-4 inline-flex items-center rounded-[9px] bg-[#f4f4f5] p-1">
          <button
            type="button"
            onClick={() => handleTabSwitch("availability")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] text-[11.5px] font-medium transition-colors cursor-pointer ${
              activeTab === "availability"
                ? "bg-[#18181b] text-white"
                : "text-[#71717a] hover:text-[#18181b]"
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Availability</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabSwitch("pricing")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] text-[11.5px] font-medium transition-colors cursor-pointer ${
              activeTab === "pricing"
                ? "bg-[#18181b] text-white"
                : "text-[#71717a] hover:text-[#18181b]"
            }`}
          >
            <span aria-hidden="true">₹</span>
            <span>Pricing</span>
          </button>
        </div>

        {activeTab === "pricing" ? (
          <div className="mt-5 max-w-[640px] rounded-[12px] border border-[#e4e4e7] bg-white p-6 space-y-4">
            <h2 className="text-[14px] font-semibold text-[#18181b]">
              Call pricing
            </h2>
            <p className="text-[12px] text-[#71717a]">
              Set the fee fans and brands pay per 1:1 session.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              <label className="block">
                <span className="text-[11.5px] font-medium text-[#52525b]">
                  30 min Video (₹)
                </span>
                <input
                  type="number"
                  value={videoPrice}
                  onChange={(e) => setVideoPrice(e.target.value)}
                  className="mt-1.5 w-full h-[38px] px-3 rounded-[8px] border border-[#e4e4e7] text-[13px] text-[#18181b] focus:outline-none focus:border-[#18181b]"
                />
              </label>
              <label className="block">
                <span className="text-[11.5px] font-medium text-[#52525b]">
                  15 min Voice (₹)
                </span>
                <input
                  type="number"
                  value={voicePrice}
                  onChange={(e) => setVoicePrice(e.target.value)}
                  className="mt-1.5 w-full h-[38px] px-3 rounded-[8px] border border-[#e4e4e7] text-[13px] text-[#18181b] focus:outline-none focus:border-[#18181b]"
                />
              </label>
              <label className="block">
                <span className="text-[11.5px] font-medium text-[#52525b]">
                  Brand Collab Call (₹)
                </span>
                <input
                  type="number"
                  value={brandPrice}
                  onChange={(e) => setBrandPrice(e.target.value)}
                  className="mt-1.5 w-full h-[38px] px-3 rounded-[8px] border border-[#e4e4e7] text-[13px] text-[#18181b] focus:outline-none focus:border-[#18181b]"
                />
              </label>
            </div>
          </div>
        ) : (
          /* Main Grid */
          <div className="mt-5 grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-5 items-start">
            {/* Left Card: Weekly hours */}
            <section className="rounded-[12px] border border-[#e4e4e7] bg-white p-5">
              <h2 className="text-[14px] font-semibold text-[#18181b]">
                Weekly hours
              </h2>
              <p className="mt-1 text-[11.5px] leading-[1.45] text-[#71717a]">
                Set when you're free. Fans and brands book from these hours —
                you approve every request. Brand calls follow your AI agent's
                hours while it's on.
              </p>

              <div className="mt-4 divide-y divide-[#f0f0f2]">
                {days.map((item, idx) => {
                  const isEditingThisDay = editingDayIndex === idx;
                  const isCopyOpen = copySourceIndex === idx;

                  return (
                    <div key={item.day} className="py-3 relative">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-start gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleDay(idx)}
                            className="flex items-center gap-2.5 w-[108px] h-[30px] text-left cursor-pointer shrink-0"
                          >
                            <span
                              className={`w-4 h-4 rounded-[4px] flex items-center justify-center text-[10px] border transition-colors ${
                                item.enabled
                                  ? "bg-[#18181b] border-[#18181b] text-white"
                                  : "bg-white border-[#d4d4d8] text-transparent"
                              }`}
                            >
                              ✓
                            </span>
                            <span
                              className={`text-[12px] font-medium ${
                                item.enabled
                                  ? "text-[#18181b]"
                                  : "text-[#a1a1aa]"
                              }`}
                            >
                              {item.day}
                            </span>
                          </button>

                          {item.enabled ? (
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                {item.slots.map((slot, slotIdx) => (
                                  <span
                                    key={`${item.day}-${slotIdx}`}
                                    className="h-[30px] px-3 rounded-[7px] border border-[#e4e4e7] bg-white text-[11.5px] text-[#3f3f46] inline-flex items-center"
                                  >
                                    {slot}
                                  </span>
                                ))}
                                {!isEditingThisDay && (
                                  <button
                                    type="button"
                                    onClick={() => openInlineEditor(idx)}
                                    aria-label={`Add slot on ${item.day}`}
                                    className="w-[30px] h-[30px] rounded-[7px] border border-[#e4e4e7] hover:border-[#18181b] text-[#52525b] hover:text-[#18181b] inline-flex items-center justify-center transition-colors cursor-pointer"
                                  >
                                    <PlusIcon className="w-2.5 h-2.5" />
                                  </button>
                                )}
                              </div>

                              {/* C25 Inline Add-Hours Editor */}
                              {isEditingThisDay && (
                                <div className="relative flex flex-wrap items-center gap-2">
                                  <div className="relative">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setStartMenuOpen((prev) => !prev)
                                      }
                                      className="h-[30px] px-2.5 rounded-[7px] border border-[#18181b] bg-white text-[11.5px] font-medium text-[#18181b] inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                      <span>{draftStart}</span>
                                      <ChevronDownIcon className="w-3 h-3 text-[#71717a]" />
                                    </button>

                                    {startMenuOpen && (
                                      <div className="absolute left-0 top-[36px] z-30 w-[160px] rounded-[10px] border border-[#e4e4e7] bg-white py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
                                        {START_TIME_OPTIONS.map((opt) => {
                                          const isSelected =
                                            draftStart === opt.label;
                                          return (
                                            <button
                                              key={opt.label}
                                              type="button"
                                              disabled={opt.inUse}
                                              onClick={() => {
                                                if (opt.inUse) return;
                                                setDraftStart(opt.label);
                                                setStartMenuOpen(false);
                                              }}
                                              className={`w-full px-3 py-1.5 text-left text-[11.5px] flex items-center justify-between ${
                                                opt.inUse
                                                  ? "text-[#a1a1aa] cursor-not-allowed"
                                                  : isSelected
                                                    ? "bg-[#f4f4f5] text-[#18181b] font-semibold cursor-pointer"
                                                    : "text-[#3f3f46] hover:bg-[#fafafa] cursor-pointer"
                                              }`}
                                            >
                                              <span>{opt.label}</span>
                                              {opt.inUse ? (
                                                <span className="text-[10px] text-[#a1a1aa]">
                                                  In use
                                                </span>
                                              ) : isSelected ? (
                                                <span className="text-[11px] text-[#18181b]">
                                                  ✓
                                                </span>
                                              ) : null}
                                            </button>
                                          );
                                        })}
                                        <div className="mt-1 pt-1.5 px-3 border-t border-[#f0f0f2] text-[9.5px] leading-[1.35] text-[#8a8a90]">
                                          Times already in your hours are greyed
                                          out.
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  <span className="text-[11px] text-[#71717a]">
                                    –
                                  </span>

                                  <div className="relative">
                                    <select
                                      value={draftEnd}
                                      onChange={(e) =>
                                        setDraftEnd(e.target.value)
                                      }
                                      aria-label="End time"
                                      className="appearance-none h-[30px] pl-2.5 pr-6 rounded-[7px] border border-[#e4e4e7] bg-white text-[11.5px] font-medium text-[#18181b] cursor-pointer focus:outline-none focus:border-[#18181b]"
                                    >
                                      {END_TIME_OPTIONS.map((endOpt) => (
                                        <option key={endOpt} value={endOpt}>
                                          {endOpt}
                                        </option>
                                      ))}
                                    </select>
                                    <ChevronDownIcon className="w-3 h-3 text-[#71717a] absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => confirmInlineSlot(idx)}
                                    aria-label="Confirm time slot"
                                    className="w-[26px] h-[26px] rounded-[6px] bg-[#18181b] hover:bg-[#27272a] text-white text-[11px] inline-flex items-center justify-center cursor-pointer"
                                  >
                                    ✓
                                  </button>
                                  <button
                                    type="button"
                                    onClick={cancelInlineSlot}
                                    aria-label="Cancel time slot"
                                    className="w-[26px] h-[26px] rounded-[6px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[#52525b] inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <CloseIcon className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11.5px] text-[#a1a1aa] h-[30px] inline-flex items-center">
                              Unavailable
                            </span>
                          )}
                        </div>

                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setCopySourceIndex((prev) =>
                                prev === idx ? null : idx,
                              )
                            }
                            className={`text-[11px] h-[30px] inline-flex items-center transition-colors cursor-pointer ${
                              isCopyOpen
                                ? "font-semibold text-[#18181b]"
                                : "font-medium text-[#71717a] hover:text-[#18181b]"
                            }`}
                          >
                            Copy
                          </button>

                          <AnimatePresence>
                            {isCopyOpen && (
                              <div className="absolute right-0 top-[34px] z-30">
                                <CopyHoursPopover
                                  sourceIndex={idx}
                                  days={days}
                                  onCancel={() => setCopySourceIndex(null)}
                                  onApply={(targets) =>
                                    applyCopyToDays(idx, targets)
                                  }
                                />
                              </div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-[8px] bg-[#f4f4f5] px-3.5 py-3 flex items-start gap-2.5 text-[11px] leading-[1.45] text-[#52525b]">
                <ShieldIcon className="w-4 h-4 text-[#71717a] shrink-0 mt-0.5" />
                <p>
                  Changes to your hours only apply to new bookings — calls
                  already booked won't change. Every request needs your
                  approval, and unanswered requests expire after 48h or 2h before
                  the call.
                </p>
              </div>
            </section>

            {/* Right Column */}
            <div className="space-y-4">
              <section className="rounded-[12px] border border-[#e4e4e7] bg-white p-5">
                <h2 className="text-[14px] font-semibold text-[#18181b]">
                  Unavailable days
                </h2>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#71717a]">
                  No one can book you on these days. If your AI agent is on, it
                  still takes brand calls.
                </p>

                <div className="mt-3.5 space-y-2">
                  {unavailableDays.map((range) => (
                    <div
                      key={range.id}
                      className="rounded-[8px] bg-[#f4f4f5] px-3 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-center leading-tight">
                          <span className="block text-[9px] font-semibold uppercase text-[#71717a]">
                            {range.month}
                          </span>
                          <span className="block text-[12px] font-bold text-[#18181b]">
                            {range.dates}
                          </span>
                        </div>
                        <div>
                          <p className="text-[11.5px] font-semibold text-[#18181b]">
                            {range.title}
                          </p>
                          <p className="text-[10.5px] text-[#71717a]">
                            {range.subtitle}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeUnavailableDay(range.id)}
                        aria-label={`Remove ${range.title}`}
                        className="text-[#71717a] hover:text-[#18181b] p-1 cursor-pointer"
                      >
                        <CloseIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddUnavailModal(true)}
                  className="mt-3 w-full h-[36px] rounded-[8px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[12px] font-medium text-[#18181b] transition-colors cursor-pointer"
                >
                  Add unavailable days
                </button>
              </section>

              <section className="rounded-[12px] border border-[#e4e4e7] bg-white p-5">
                <h2 className="text-[14px] font-semibold text-[#18181b]">
                  Booking rules
                </h2>
                <p className="mt-1 text-[11px] text-[#71717a]">
                  Recommended settings — most creators keep these.
                </p>

                <div className="mt-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] text-[#3f3f46]">
                      Break between calls
                    </span>
                    <div className="relative">
                      <select
                        value={breakTime}
                        onChange={(e) => {
                          setBreakTime(e.target.value);
                          markDirty();
                        }}
                        aria-label="Break between calls"
                        className="appearance-none h-[30px] pl-3 pr-7 rounded-[7px] bg-[#f4f4f5] text-[11.5px] font-medium text-[#18181b] cursor-pointer focus:outline-none"
                      >
                        <option value="10 min">10 min</option>
                        <option value="15 min">15 min</option>
                        <option value="30 min">30 min</option>
                      </select>
                      <ChevronDownIcon className="w-3 h-3 text-[#71717a] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] text-[#3f3f46]">
                      Notice before a booking
                    </span>
                    <div className="relative">
                      <select
                        value={noticeTime}
                        onChange={(e) => {
                          setNoticeTime(e.target.value);
                          markDirty();
                        }}
                        aria-label="Notice before a booking"
                        className="appearance-none h-[30px] pl-3 pr-7 rounded-[7px] bg-[#f4f4f5] text-[11.5px] font-medium text-[#18181b] cursor-pointer focus:outline-none"
                      >
                        <option value="12 hours">12 hours</option>
                        <option value="24 hours">24 hours</option>
                        <option value="48 hours">48 hours</option>
                      </select>
                      <ChevronDownIcon className="w-3 h-3 text-[#71717a] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] text-[#3f3f46]">
                      Book up to
                    </span>
                    <div className="relative">
                      <select
                        value={bookAhead}
                        onChange={(e) => {
                          setBookAhead(e.target.value);
                          markDirty();
                        }}
                        aria-label="Book up to"
                        className="appearance-none h-[30px] pl-3 pr-7 rounded-[7px] bg-[#f4f4f5] text-[11.5px] font-medium text-[#18181b] cursor-pointer focus:outline-none"
                      >
                        <option value="14 days ahead">14 days ahead</option>
                        <option value="30 days ahead">30 days ahead</option>
                        <option value="60 days ahead">60 days ahead</option>
                      </select>
                      <ChevronDownIcon className="w-3 h-3 text-[#71717a] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetRules}
                  className="mt-3.5 text-[11px] font-medium text-[#52525b] hover:text-[#18181b] cursor-pointer"
                >
                  Reset to recommended
                </button>
              </section>

              {!initialInlineEdit && initialModalPreset === "none" && (
                <section className="rounded-[12px] border border-[#e4e4e7] bg-white p-5">
                  <h2 className="text-[14px] font-semibold text-[#18181b]">
                    Barter collaborations
                  </h2>
                  <p className="mt-1 text-[11px] leading-[1.45] text-[#71717a]">
                    Whether brands can offer you a product-exchange deal instead
                    of a paid one — based on your Instagram follower count.
                  </p>

                  <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#18181b]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#18181b] shrink-0" />
                    <span>
                      Available to you — under 10,000 Instagram followers
                    </span>
                  </p>

                  <p className="mt-2 text-[10.5px] leading-[1.45] text-[#71717a]">
                    AI never takes a barter call, even if your AI agent is on.
                    You'll handle those yourself.
                  </p>
                </section>
              )}
            </div>
          </div>
        )}

        {/* Floating Booking Link Pill */}
        {!showSavedToast && (
          <div className="mt-6 flex justify-end">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#e4e4e7] bg-white pl-3.5 pr-1.5 py-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
              <GlobeIcon className="w-4 h-4 text-[#71717a] shrink-0" />
              <div className="text-left leading-tight">
                <span className="block text-[9.5px] text-[#71717a]">
                  Your booking page
                </span>
                <span className="block text-[11.5px] font-semibold text-[#18181b]">
                  creator.link/aisha
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyBookingUrl}
                className="px-3 py-1.5 rounded-full border border-[#e4e4e7] bg-[#fafafa] hover:bg-[#f4f4f5] text-[11px] font-medium text-[#18181b] cursor-pointer"
              >
                {copiedLink ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={onOpenWebsitePreview}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#18181b] hover:bg-[#27272a] text-white text-[11px] font-medium cursor-pointer"
              >
                <ArrowUpRightIcon className="w-3 h-3" />
                <span>Open</span>
              </button>
            </div>
          </div>
        )}

        {/* C40b — Changes Saved Green Toast */}
        <AnimatePresence>
          {showSavedToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="fixed bottom-16 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2 rounded-[8px] bg-[#2a9155] text-white px-4 py-2.5 text-[12px] font-medium shadow-lg"
            >
              <span aria-hidden="true">✓</span>
              <span>
                Availability saved · Your booked calls stay as they are
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* C27 Add Unavailable Days Modal */}
        <AnimatePresence>
          {showAddUnavailModal && (
            <AddUnavailableDaysModal
              onCancel={() => setShowAddUnavailModal(false)}
              onConfirm={handleConfirmUnavailable}
            />
          )}
        </AnimatePresence>

        {/* C41 / C42 Unsaved Changes Modal */}
        <AnimatePresence>
          {unsavedModalMode && (
            <UnsavedChangesModal
              mode={unsavedModalMode}
              onDiscard={() => {
                const mode = unsavedModalMode;
                setUnsavedModalMode(null);
                setIsDirty(false);
                if (mode === "leave") {
                  onBackToBookings();
                } else {
                  setActiveTab("pricing");
                }
              }}
              onSaveAndContinue={() => {
                const mode = unsavedModalMode;
                setUnsavedModalMode(null);
                handleSave(() => {
                  if (mode === "leave") {
                    onBackToBookings();
                  } else {
                    setActiveTab("pricing");
                  }
                });
              }}
              onStay={() => setUnsavedModalMode(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
