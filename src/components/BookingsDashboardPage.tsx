import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SAMPLE_PORTRAIT_DATA_URL } from "../assets/samplePortrait";
import { DeclineRequestModal, RequestDetailsDrawer } from "./BookingModals";
import { CalendarIcon, ChevronRightIcon, GlobeIcon } from "./DashboardIcons";
import { DashboardLayout } from "./DashboardLayout";

export type BookingsCallVariant =
  | "fans-2h"
  | "starts-8m"
  | "live-now"
  | "c23-details"
  | "c36-decline"
  | "c1-declined"
  | "c1-cancel-all";

interface BookingsDashboardPageProps {
  username: string;
  callVariant: BookingsCallVariant;
  onManageAvailability: () => void;
  onOpenWebsitePreview: () => void;
}

export interface BookingRequest {
  id: string;
  name: string;
  initial: string;
  handle: string;
  memberSince?: string;
  historyLabel: string;
  callType: "Video" | "Voice";
  duration: string;
  price: string;
  respondIn: string;
  dateTime: string;
  quote?: string;
  fullMessage?: string;
  slotNotice?: string;
}

interface UpcomingCall {
  id: string;
  dayTop: string;
  dayNum: string;
  isToday?: boolean;
  name: string;
  initial: string;
  details: string;
}

const INITIAL_REQUESTS: BookingRequest[] = [
  {
    id: "req-priya",
    name: "Priya Sharma",
    initial: "P",
    handle: "@priya.wellness",
    memberSince: "Fan since Aug 2026",
    historyLabel: "First-time booking",
    callType: "Video",
    duration: "30 min",
    price: "₹1,500",
    respondIn: "Respond in 22h",
    dateTime: "Thu, Oct 8 · 4:00 – 4:30 PM",
    quote: "Excited to chat about my wellness routine — first time booking!",
    fullMessage:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
    slotNotice:
      "1 other request for this time — the first one you accept gets the slot",
  },
  {
    id: "req-rohan",
    name: "Rohan Mehta",
    initial: "R",
    handle: "@rohan.lifts",
    memberSince: "Fan since May 2026",
    historyLabel: "Booked 2 calls before",
    callType: "Voice",
    duration: "15 min",
    price: "₹800",
    respondIn: "Respond in 40h",
    dateTime: "Fri, Oct 9 · 11:00 – 11:15 AM",
    quote: "Quick fitness Q&A, following up on your last reel.",
    fullMessage:
      "Quick fitness Q&A, following up on your last reel. Wanted to check form tips.",
  },
];

const INITIAL_UPCOMING: UpcomingCall[] = [
  {
    id: "up-kabir",
    dayTop: "TODAY",
    dayNum: "5",
    isToday: true,
    name: "Kabir Singh",
    initial: "K",
    details: "4:00 – 4:30 PM · Video · 30 min · ₹1,500",
  },
  {
    id: "up-ananya",
    dayTop: "WED",
    dayNum: "7",
    name: "Ananya Rao",
    initial: "A",
    details: "6:00 – 6:15 PM · Voice · 15 min · ₹800",
  },
  {
    id: "up-meera",
    dayTop: "SAT",
    dayNum: "10",
    name: "Meera Iyer",
    initial: "M",
    details: "12:00 – 12:30 PM · Video · 30 min · ₹1,500",
  },
];

const STATS = [
  "Total live streams",
  "Total video calls",
  "Total audio calls",
  "Total bookings",
] as const;

export function BookingsDashboardPage({
  username,
  callVariant,
  onManageAvailability,
  onOpenWebsitePreview,
}: BookingsDashboardPageProps) {
  const [requests, setRequests] = useState<BookingRequest[]>(INITIAL_REQUESTS);
  const [upcoming, setUpcoming] = useState<UpcomingCall[]>(INITIAL_UPCOMING);
  const [segmentTab, setSegmentTab] = useState<"Brands" | "Fans">("Fans");
  const [detailsRequest, setDetailsRequest] = useState<BookingRequest | null>(
    null,
  );
  const [declineRequest, setDeclineRequest] = useState<BookingRequest | null>(
    null,
  );
  const [declinedBanner, setDeclinedBanner] = useState<BookingRequest | null>(
    null,
  );
  const [actionToast, setActionToast] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActionToast(null);
    setUpcoming(INITIAL_UPCOMING);
    if (callVariant === "c23-details") {
      setRequests(INITIAL_REQUESTS);
      setDetailsRequest(INITIAL_REQUESTS[0]);
      setDeclineRequest(null);
      setDeclinedBanner(null);
    } else if (callVariant === "c36-decline") {
      setRequests(INITIAL_REQUESTS);
      setDetailsRequest(null);
      setDeclineRequest(INITIAL_REQUESTS[0]);
      setDeclinedBanner(null);
    } else if (callVariant === "c1-declined") {
      setRequests([INITIAL_REQUESTS[1]]);
      setDetailsRequest(null);
      setDeclineRequest(null);
      setDeclinedBanner(INITIAL_REQUESTS[0]);
    } else {
      setRequests(INITIAL_REQUESTS);
      setDetailsRequest(null);
      setDeclineRequest(null);
      setDeclinedBanner(null);
    }
  }, [callVariant]);

  const isFansVariant = callVariant === "fans-2h";
  const isLiveNow = callVariant === "live-now";
  const isStartsSoon = callVariant === "starts-8m";
  const isDeclinedView = callVariant === "c1-declined" || Boolean(declinedBanner);
  const isCancelAllView = callVariant === "c1-cancel-all";
  const showSegmentTabs =
    callVariant === "c23-details" || callVariant === "c36-decline";
  const showTopStats = !isCancelAllView && !showSegmentTabs;

  const handleAccept = (req: BookingRequest) => {
    setRequests((prev) => prev.filter((item) => item.id !== req.id));
    setUpcoming((prev) => [
      ...prev,
      {
        id: `up-${req.id}`,
        dayTop: req.dateTime.slice(0, 3).toUpperCase(),
        dayNum: req.dateTime.match(/\d+/)?.[0] ?? "8",
        name: req.name,
        initial: req.initial,
        details: `${req.dateTime.split("·")[1]?.trim() ?? "4:00 PM"} · ${req.callType} · ${req.duration} · ${req.price}`,
      },
    ]);
    setDetailsRequest(null);
    setActionToast(`Accepted booking from ${req.name}`);
  };

  const handleConfirmDecline = (req: BookingRequest) => {
    setRequests((prev) => prev.filter((item) => item.id !== req.id));
    setDeclineRequest(null);
    setDetailsRequest(null);
    setDeclinedBanner(req);
  };

  const handleUndoDecline = () => {
    if (!declinedBanner) return;
    setRequests((prev) => [declinedBanner, ...prev]);
    setDeclinedBanner(null);
  };

  const handleCancelAllUpcoming = () => {
    setUpcoming([]);
    setActionToast("All upcoming calls have been cancelled.");
  };

  return (
    <DashboardLayout
      username={username}
      activeNav="bookings"
      onOpenWebsitePreview={onOpenWebsitePreview}
    >
      <div className="max-w-[1060px] px-6 sm:px-9 pt-7 pb-24">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#18181b]">
              Bookings
            </h1>
            <p className="mt-0.5 text-[12.5px] text-[#71717a]">
              Manage 1:1 call requests from fans and brands, and your upcoming
              calls.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onManageAvailability}
              className="inline-flex items-center gap-2 h-[36px] px-3.5 rounded-[8px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[12px] font-medium text-[#18181b] transition-colors cursor-pointer"
            >
              <CalendarIcon className="w-3.5 h-3.5 text-[#52525b]" />
              <span>Manage availability &amp; Pricing</span>
            </button>

            {callVariant === "c36-decline" && (
              <button
                type="button"
                onClick={() =>
                  setActionToast("Opening brand call scheduler...")
                }
                className="inline-flex items-center gap-2 h-[36px] px-3.5 rounded-[8px] bg-[#18181b] hover:bg-[#27272a] text-white text-[12px] font-medium transition-colors cursor-pointer"
              >
                <span>Schedule a brand call</span>
              </button>
            )}
          </div>
        </div>

        {/* Brands / Fans Segmented Toggle (C23 / C36) */}
        {showSegmentTabs && (
          <div className="mt-4 inline-flex items-center rounded-[9px] bg-[#f4f4f5] p-1">
            {(["Brands", "Fans"] as const).map((tab) => {
              const active = segmentTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSegmentTab(tab)}
                  className={`px-3.5 py-1.5 rounded-[7px] text-[11.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#18181b] text-white"
                      : "text-[#71717a] hover:text-[#18181b]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        )}

        {/* 4 Stat Cards */}
        {showTopStats && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {STATS.map((label) => (
              <div
                key={label}
                className="rounded-[12px] border border-[#e4e4e7] bg-white p-2.5"
              >
                <div className="rounded-[8px] bg-[#f4f4f5] px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#71717a]">
                    <span
                      className="w-4 h-4 rounded-[4px] bg-[#ede9fe] text-[#7c3aed] inline-flex items-center justify-center text-[9px]"
                      aria-hidden="true"
                    >
                      ▣
                    </span>
                    <span className="truncate">{label}</span>
                  </div>
                  <p className="mt-1 text-[17px] font-bold text-[#18181b]">
                    1,000
                  </p>
                </div>
                <p className="mt-2 px-1 text-[10.5px] text-[#71717a] flex items-center gap-1">
                  <span className="text-[#16a34a] font-semibold">↗ +12</span>
                  <span>from last week</span>
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Main 2-Column Content */}
        <div className="mt-5 grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-5 items-start">
          {/* Left Column: Requests + Upcoming */}
          <div>
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setActionToast("Viewing past completed calls.")}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#52525b] hover:text-[#18181b] cursor-pointer"
              >
                <span>Past calls</span>
                <ChevronRightIcon className="w-3 h-3" />
              </button>
            </div>

            {/* NEEDS YOUR RESPONSE */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold tracking-[0.06em] uppercase text-[#52525b]">
                  NEEDS YOUR RESPONSE
                </span>
                <span className="px-1.5 py-0.5 rounded-[5px] bg-[#f4f4f5] text-[10px] font-semibold text-[#52525b]">
                  {requests.length}
                </span>
              </div>
              <span className="text-[10.5px] text-[#8a8a90]">
                Unanswered requests expire after 48h, or 2h before the call
              </span>
            </div>

            <div className="space-y-3">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-[12px] border border-[#e4e4e7] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      {isFansVariant ? (
                        <img
                          src={SAMPLE_PORTRAIT_DATA_URL}
                          alt={req.name}
                          className="w-8 h-8 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <span className="w-8 h-8 rounded-full bg-[#f4f4f5] text-[#52525b] text-[11.5px] font-semibold flex items-center justify-center shrink-0">
                          {req.initial}
                        </span>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[12.5px] font-semibold text-[#18181b]">
                            {req.name}
                          </span>
                          <span className="text-[10.5px] text-[#71717a]">
                            {req.callType === "Video" ? "📹" : "📞"}{" "}
                            {req.callType} · {req.duration}
                          </span>
                        </div>
                        <p className="text-[10.5px] text-[#71717a] mt-0.5">
                          {req.handle} · {req.historyLabel}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-[12.5px] font-bold text-[#18181b]">
                        {req.price}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 rounded-[5px] bg-[#fef3c7]/80 px-2 py-0.5 text-[10px] font-medium text-[#b45309]">
                        <span aria-hidden="true">◷</span>
                        <span>{req.respondIn}</span>
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#3f3f46]">
                    <CalendarIcon className="w-3.5 h-3.5 text-[#71717a]" />
                    <span>{req.dateTime}</span>
                  </p>

                  {(isFansVariant || showSegmentTabs || isCancelAllView) &&
                    req.slotNotice && (
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-[6px] bg-[#f4f4f5] px-2.5 py-1 text-[10.5px] text-[#52525b]">
                        <span aria-hidden="true">◷</span>
                        <span>{req.slotNotice}</span>
                      </p>
                    )}

                  {(showSegmentTabs || isDeclinedView) && req.quote && (
                    <p className="mt-2 text-[11px] text-[#52525b]">
                      "{req.quote}"
                    </p>
                  )}

                  <div className="mt-3 pt-3 border-t border-[#f4f4f5] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setDetailsRequest(req)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#52525b] hover:text-[#18181b] cursor-pointer"
                    >
                      <span>View details</span>
                      <ChevronRightIcon className="w-3 h-3" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDeclineRequest(req)}
                        className="px-3.5 py-1.5 rounded-[7px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[11.5px] font-medium text-[#18181b] cursor-pointer"
                      >
                        Decline
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAccept(req)}
                        className="px-3.5 py-1.5 rounded-[7px] bg-[#18181b] hover:bg-[#27272a] text-white text-[11.5px] font-medium cursor-pointer"
                      >
                        Accept
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* UPCOMING */}
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-[10px] font-semibold tracking-[0.06em] uppercase text-[#52525b]">
                  UPCOMING
                </span>
                <span className="px-1.5 py-0.5 rounded-[5px] bg-[#f4f4f5] text-[10px] font-semibold text-[#52525b]">
                  {upcoming.length}
                </span>
              </div>

              <div className="rounded-[12px] border border-[#e4e4e7] bg-white divide-y divide-[#f0f0f2]">
                {upcoming.map((call) => {
                  const isTodayRow = Boolean(call.isToday);
                  return (
                    <div
                      key={call.id}
                      className="p-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-[8px] flex flex-col items-center justify-center leading-none shrink-0 ${
                            isTodayRow
                              ? "bg-[#18181b] text-white"
                              : "bg-[#f4f4f5] text-[#52525b]"
                          }`}
                        >
                          <span className="text-[8px] font-semibold uppercase">
                            {call.dayTop}
                          </span>
                          <span className="mt-0.5 text-[13px] font-bold">
                            {call.dayNum}
                          </span>
                        </div>

                        {isFansVariant ? (
                          <img
                            src={SAMPLE_PORTRAIT_DATA_URL}
                            alt={call.name}
                            className="w-7 h-7 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <span className="w-7 h-7 rounded-full bg-[#f4f4f5] text-[#52525b] text-[10.5px] font-semibold flex items-center justify-center shrink-0">
                            {call.initial}
                          </span>
                        )}

                        <div className="min-w-0">
                          <p className="text-[12px] font-semibold text-[#18181b] truncate">
                            {call.name}
                          </p>
                          <p className="text-[10.5px] text-[#71717a] truncate">
                            {call.details}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isTodayRow ? (
                          <>
                            {isStartsSoon && (
                              <>
                                <span className="rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[10px] font-medium text-[#15803d]">
                                  ◷ Starts in 8 min
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActionToast(
                                      `Joining call with ${call.name}...`,
                                    )
                                  }
                                  className="px-3 py-1.5 rounded-[7px] bg-[#18181b] hover:bg-[#27272a] text-white text-[11px] font-medium cursor-pointer"
                                >
                                  📹 Join
                                </button>
                              </>
                            )}

                            {isLiveNow && (
                              <>
                                <span className="rounded-full bg-[#fef2f2] px-2.5 py-1 text-[10px] font-medium text-[#dc2626]">
                                  ● Live
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActionToast(
                                      `Joining live call with ${call.name}...`,
                                    )
                                  }
                                  className="px-3 py-1.5 rounded-[7px] bg-[#c9342c] hover:bg-[#b52c25] text-white text-[11px] font-medium cursor-pointer"
                                >
                                  📹 Join now
                                </button>
                              </>
                            )}

                            {!isStartsSoon && !isLiveNow && (
                              <span className="text-[10.5px] text-[#71717a] mr-1">
                                ◷ Starts in 2h 15m
                              </span>
                            )}
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setActionToast(`Viewing details for ${call.name}`)
                            }
                            className="px-3 py-1.5 rounded-[7px] border border-[#e4e4e7] bg-white hover:bg-[#fafafa] text-[11px] font-medium text-[#18181b] cursor-pointer"
                          >
                            Details
                          </button>
                        )}
                        <span
                          className="text-[#a1a1aa] px-1 text-[12px]"
                          aria-hidden="true"
                        >
                          ···
                        </span>
                      </div>
                    </div>
                  );
                })}
                {upcoming.length === 0 && (
                  <p className="p-5 text-center text-[12px] text-[#71717a]">
                    No upcoming calls scheduled.
                  </p>
                )}
              </div>

              {isCancelAllView && upcoming.length > 0 && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={handleCancelAllUpcoming}
                    className="px-5 py-2.5 rounded-[8px] bg-[#e5484d] hover:bg-[#d1393e] text-white text-[12px] font-semibold transition-colors cursor-pointer"
                  >
                    Cancel all upcoming calls
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            {/* Mini KPI cards shown in Declined state (Image 3) */}
            {isDeclinedView && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-3.5">
                    <p className="text-[10.5px] text-[#52525b]">
                      Needs your response
                    </p>
                    <p className="mt-2 text-[22px] font-bold text-[#18181b]">
                      03
                    </p>
                    <p className="mt-1 text-[9.5px] text-[#71717a]">
                      2 from fans · 2 from brands
                    </p>
                  </div>
                  <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-3.5">
                    <p className="text-[10.5px] text-[#52525b]">
                      Upcoming this week
                    </p>
                    <p className="mt-2 text-[22px] font-bold text-[#18181b]">
                      05
                    </p>
                    <p className="mt-1 text-[9.5px] text-[#71717a]">
                      Next: Today, 4:00 PM
                    </p>
                  </div>
                </div>

                <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-3.5">
                  <p className="text-[10.5px] text-[#52525b]">
                    Earned from calls · Oct
                  </p>
                  <p className="mt-1.5 text-[22px] font-bold text-[#18181b]">
                    ₹24,300
                  </p>
                  <p className="mt-1 text-[10px] text-[#71717a]">
                    +18% vs September
                  </p>
                </div>
              </>
            )}

            {/* Next Call / Live Now Dark Card */}
            <div className="rounded-[12px] bg-[#141416] text-white p-4">
              <div className="flex items-center justify-between text-[10.5px]">
                <span
                  className={`px-2 py-0.5 rounded-[5px] font-medium ${
                    isLiveNow
                      ? "bg-[#dc2626]/20 text-[#f87171]"
                      : "bg-white/10 text-[#d4d4d8]"
                  }`}
                >
                  {isLiveNow ? "Live now" : "Next call"}
                </span>
                <span className="text-[#a1a1aa]">
                  {isLiveNow
                    ? "Started 2 min ago"
                    : isStartsSoon
                      ? "in 8 min"
                      : "in 2h 15m"}
                </span>
              </div>

              <div className="mt-3.5 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-white/15 text-white text-[11.5px] font-semibold flex items-center justify-center shrink-0">
                  K
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold">Kabir Singh</p>
                  <p className="text-[10.5px] text-[#a1a1aa]">
                    Today · 4:00 PM · Video · 30 min
                  </p>
                </div>
              </div>

              {isLiveNow ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActionToast("Joining Kabir Singh live...")}
                  className="mt-4 w-full h-[36px] rounded-[7px] bg-[#c9342c] hover:bg-[#b52c25] text-white text-[12px] font-semibold cursor-pointer"
                >
                  Join now
                </motion.button>
              ) : isStartsSoon ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActionToast("Opening call lobby...")}
                  className="mt-4 w-full h-[36px] rounded-[7px] bg-white hover:bg-neutral-100 text-[#18181b] text-[12px] font-semibold cursor-pointer"
                >
                  Join call
                </motion.button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-4 w-full h-[36px] rounded-[7px] bg-[#27272a] text-[#a1a1aa] text-[12px] font-medium cursor-not-allowed"
                >
                  Opens at 3:50 PM
                </button>
              )}

              <p className="mt-2.5 text-[10px] text-[#71717a]">
                {isLiveNow
                  ? "Kabir is waiting for you."
                  : isStartsSoon
                    ? "Check your camera and mic in the lobby before Kabir joins."
                    : "You can join 10 minutes before the call."}
              </p>
            </div>

            {/* AI Agent Brand Summary */}
            <div className="rounded-[12px] border border-[#e4e4e7] bg-white px-4 py-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-[13px] text-[#52525b]" aria-hidden="true">
                  ✦
                </span>
                <p className="text-[11px] font-medium text-[#3f3f46] leading-[1.35]">
                  Your AI agent spoke with 2 brands — Zomato and Lenskart
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setActionToast("Viewing AI agent brand call summaries.")
                }
                className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#18181b] hover:underline shrink-0 cursor-pointer"
              >
                <span>View all</span>
                <ChevronRightIcon className="w-3 h-3" />
              </button>
            </div>

            {/* Your booking link card shown on C36 */}
            {callVariant === "c36-decline" && (
              <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-4">
                <h3 className="text-[12.5px] font-semibold text-[#18181b]">
                  Your booking link
                </h3>
                <p className="mt-1 text-[10.5px] leading-[1.45] text-[#71717a]">
                  One link for everyone — bio, stories, emails, media kit. Fans
                  and brands book from the same hours and tell us who they are
                  when booking.
                </p>
                <div className="mt-3 rounded-[8px] bg-[#f4f4f5] px-3 py-2 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[11px] font-medium text-[#18181b] truncate">
                    <GlobeIcon className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
                    <span>creator.link/aisha</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard
                        ?.writeText("https://creator.link/aisha")
                        .catch(() => {});
                      setCopiedLink(true);
                      window.setTimeout(() => setCopiedLink(false), 1600);
                    }}
                    className="px-2.5 py-1 rounded-[6px] border border-[#e4e4e7] bg-white text-[10.5px] font-medium text-[#18181b] cursor-pointer"
                  >
                    {copiedLink ? "Copied" : "Copy"}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onOpenWebsitePreview}
                  className="mt-2.5 text-[10.5px] font-medium text-[#52525b] hover:text-[#18181b] cursor-pointer"
                >
                  ↗ Preview booking page
                </button>
              </div>
            )}
          </div>
        </div>

        {actionToast && (
          <p className="mt-4 inline-block rounded-[8px] bg-[#18181b] text-white px-3.5 py-2 text-[11.5px]">
            {actionToast}
          </p>
        )}

        {/* Green Declined + Refunded Toast with Undo */}
        <AnimatePresence>
          {declinedBanner && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="fixed bottom-16 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-3 rounded-[8px] bg-[#2a9155] text-white px-4 py-2.5 text-[12px] font-medium shadow-lg"
            >
              <span>
                ✓ Request declined · {declinedBanner.name.split(" ")[0]} is
                refunded {declinedBanner.price}
              </span>
              <button
                type="button"
                onClick={handleUndoDecline}
                className="underline underline-offset-2 font-semibold hover:text-white/90 cursor-pointer"
              >
                Undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* C23 Request Details Side Panel */}
        <AnimatePresence>
          {detailsRequest && (
            <RequestDetailsDrawer
              request={detailsRequest}
              onClose={() => setDetailsRequest(null)}
              onDecline={() => {
                setDeclineRequest(detailsRequest);
                setDetailsRequest(null);
              }}
              onAccept={() => handleAccept(detailsRequest)}
            />
          )}
        </AnimatePresence>

        {/* C36 Decline Request Modal */}
        <AnimatePresence>
          {declineRequest && (
            <DeclineRequestModal
              request={declineRequest}
              onCancel={() => setDeclineRequest(null)}
              onConfirmDecline={() => handleConfirmDecline(declineRequest)}
            />
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
