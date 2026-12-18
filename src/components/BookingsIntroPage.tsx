import { motion } from "motion/react";
import { ArrowUpRightIcon, CalendarIcon } from "./DashboardIcons";
import { DashboardLayout } from "./DashboardLayout";

interface BookingsIntroPageProps {
  username: string;
  availabilitySaved?: boolean;
  onSetupBookings: () => void;
  onOpenWebsitePreview: () => void;
}

export function BookingsIntroPage({
  username,
  availabilitySaved = false,
  onSetupBookings,
  onOpenWebsitePreview,
}: BookingsIntroPageProps) {
  const completedSteps = availabilitySaved ? 1 : 0;

  return (
    <DashboardLayout
      username={username}
      activeNav="bookings"
      onOpenWebsitePreview={onOpenWebsitePreview}
    >
      <div className="max-w-[980px] px-6 sm:px-9 pt-7 pb-10">
        {/* Header */}
        <header>
          <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#18181b]">
            Bookings
          </h1>
          <p className="mt-1 text-[12.5px] text-[#71717a]">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </header>

        {/* Hero Dark Card */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 rounded-[14px] bg-[#141416] text-white px-7 py-8 sm:px-10 sm:py-10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 items-center"
        >
          {/* Left Copy & CTA */}
          <div className="relative z-10">
            <p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#a1a1aa]">
              BOOKINGS · 1:1 CALLS
            </p>
            <h2 className="mt-2.5 text-[26px] sm:text-[31px] font-bold leading-[1.15] tracking-[-0.025em]">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-3 text-[12.5px] leading-[1.55] text-[#a1a1aa] max-w-[410px]">
              Fans book paid video or voice calls with you. Brands book calls to
              talk collabs. You set the hours and prices — and approve every
              request.
            </p>

            <motion.button
              type="button"
              onClick={onSetupBookings}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-white hover:bg-neutral-100 text-[#18181b] text-[12.5px] font-semibold px-4 py-2.5 cursor-pointer"
            >
              <span>Set up bookings</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </motion.button>

            <p className="mt-3 text-[10.5px] text-[#71717a]">
              Takes about 3 minutes. Nothing goes live until you share your link.
            </p>
          </div>

          {/* Right Concentric Rings + Floating Request Mockup */}
          <div className="relative flex flex-col items-center justify-center py-4">
            {/* Subtle Concentric Circles */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-[210px] h-[210px] rounded-full border border-white/[0.06]" />
              <div className="absolute w-[290px] h-[290px] rounded-full border border-white/[0.05]" />
              <div className="absolute w-[370px] h-[370px] rounded-full border border-white/[0.035]" />
            </div>

            {/* Tilted White Booking Request Card */}
            <div className="relative z-10 w-full max-w-[265px] rounded-[12px] bg-white text-[#18181b] p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] -rotate-[2deg]">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#e4e4e7] text-[#52525b] text-[11px] font-semibold flex items-center justify-center shrink-0">
                    P
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="text-[11.5px] font-semibold text-[#18181b] truncate">
                      Priya Sharma
                    </p>
                    <p className="text-[9.5px] text-[#71717a] truncate">
                      Video · 30 min · Thu 4:00 PM
                    </p>
                  </div>
                </div>
                <span className="text-[12px] font-bold text-[#18181b] shrink-0">
                  ₹1,500
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <span className="py-1.5 rounded-[6px] border border-[#e4e4e7] bg-white text-[11px] font-medium text-[#18181b] text-center">
                  Decline
                </span>
                <span className="py-1.5 rounded-[6px] bg-[#18181b] text-white text-[11px] font-medium text-center">
                  Accept
                </span>
              </div>
            </div>

            {/* Floating Brand Collab Pill */}
            <div className="relative z-10 mt-3.5 ml-10 inline-flex items-center gap-1.5 rounded-full bg-white text-[#18181b] px-3 py-1.5 text-[10.5px] font-semibold shadow-lg">
              <span
                className="w-3.5 h-3.5 rounded-full bg-[#f4f4f5] flex items-center justify-center text-[8px]"
                aria-hidden="true"
              >
                ✦
              </span>
              <span>Nike wants a collab call</span>
            </div>
          </div>
        </motion.section>

        {/* Get Started 2-Step Card */}
        <section className="mt-5 rounded-[12px] border border-[#e4e4e7] bg-white overflow-hidden">
          <div className="px-5 py-3 border-b border-[#f0f0f2] flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-semibold tracking-[0.06em] uppercase text-[#71717a]">
              GET STARTED · 2 STEPS + 2s OPTIONAL
            </span>
            <div className="flex items-center gap-2 text-[11px] text-[#71717a]">
              <div className="flex items-center gap-1">
                <span
                  className={`w-5 h-1 rounded-full ${
                    completedSteps >= 1 ? "bg-[#18181b]" : "bg-[#e4e4e7]"
                  }`}
                />
                <span className="w-5 h-1 rounded-full bg-[#e4e4e7]" />
              </div>
              <span>{completedSteps} of 2 done</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#f0f0f2]">
            {/* Step 1 */}
            <div className="p-5 flex flex-col justify-between">
              <div>
                <span className="w-5 h-5 rounded-[5px] bg-[#f4f4f5] text-[#52525b] text-[10.5px] font-semibold inline-flex items-center justify-center">
                  1
                </span>
                <h3 className="mt-3 text-[13.5px] font-semibold text-[#18181b]">
                  Set your hours &amp; prices
                </h3>
                <p className="mt-1 text-[11.5px] leading-[1.45] text-[#71717a]">
                  Pick when people can book you and what each call costs — all on
                  one page.
                </p>
              </div>

              <div className="mt-4">
                <motion.button
                  type="button"
                  onClick={onSetupBookings}
                  whileHover={{ backgroundColor: "#27272a" }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#18181b] text-white text-[11.5px] font-medium px-3.5 py-2 cursor-pointer"
                >
                  <CalendarIcon className="w-3.5 h-3.5" />
                  <span>Set hours &amp; prices</span>
                </motion.button>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-5">
              <span className="w-5 h-5 rounded-[5px] bg-[#f4f4f5] text-[#52525b] text-[10.5px] font-semibold inline-flex items-center justify-center">
                2
              </span>
              <div className="mt-3 flex items-center gap-2">
                <h3 className="text-[13.5px] font-semibold text-[#18181b]">
                  Let AI take brand calls
                </h3>
                <span className="rounded-[5px] bg-[#f4f4f5] px-2 py-0.5 text-[10px] font-medium text-[#71717a]">
                  Optional
                </span>
              </div>
              <p className="mt-1 text-[11.5px] leading-[1.45] text-[#71717a]">
                Your AI agent talks in your voice, finds out budget and timeline,
                and sends you a summary.
              </p>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
