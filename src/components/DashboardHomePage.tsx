import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import {
  CallNotificationToast,
  type CallNotificationVariant,
} from "./CallNotificationToast";
import { DashboardLayout } from "./DashboardLayout";

interface DashboardHomePageProps {
  firstName: string;
  username: string;
  notificationVariant: CallNotificationVariant | null;
  onOpenWebsitePreview: () => void;
  onOpenBookings: () => void;
  onJoinCall: (variant: CallNotificationVariant) => void;
}

export function DashboardHomePage({
  firstName,
  username,
  notificationVariant,
  onOpenWebsitePreview,
  onOpenBookings,
  onJoinCall,
}: DashboardHomePageProps) {
  const [visibleToast, setVisibleToast] =
    useState<CallNotificationVariant | null>(notificationVariant);
  const [reminderNotice, setReminderNotice] = useState<string | null>(null);

  useEffect(() => {
    setVisibleToast(notificationVariant);
    setReminderNotice(null);
  }, [notificationVariant]);

  const displayFirstName = firstName.trim() || "Aanya";

  return (
    <DashboardLayout
      username={username}
      activeNav="bookings"
      onOpenWebsitePreview={onOpenWebsitePreview}
      onSelectNav={(nav) => {
        if (nav === "bookings") onOpenBookings();
      }}
    >
      <div className="max-w-[1040px] px-6 sm:px-9 pt-7 pb-24 relative">
        <header>
          <h1 className="text-[20px] font-bold tracking-[-0.02em] text-[#18181b]">
            Good afternoon, {displayFirstName}
          </h1>
          <p className="mt-1 text-[11.5px] text-[#71717a]">
            Here's what's happening with your page today.
          </p>
        </header>

        {/* 4 Skeleton KPI Cards */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded-[12px] border border-[#ececee] bg-white p-4 space-y-3"
            >
              <div className="h-2 w-20 rounded-full bg-[#e6e4df]" />
              <div className="h-4 w-12 rounded-[5px] bg-[#eae9ec]" />
            </div>
          ))}
        </div>

        {/* 2 Large Skeleton Content Cards */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="rounded-[12px] border border-[#ececee] bg-white p-5 min-h-[250px] space-y-3.5"
            >
              <div className="h-2.5 w-3/4 rounded-full bg-[#e2e0da]" />
              <div className="h-2 w-1/2 rounded-full bg-[#eae9ec]" />
              <div className="h-2 w-5/6 rounded-full bg-[#eae9ec]" />
              <div className="h-2 w-2/3 rounded-full bg-[#eae9ec]" />
              <div className="h-2 w-4/5 rounded-full bg-[#eae9ec]" />
              <div className="h-2 w-1/2 rounded-full bg-[#eae9ec]" />
            </div>
          ))}
        </div>

        {reminderNotice && (
          <p className="mt-4 inline-block rounded-[8px] bg-[#18181b] text-white px-3.5 py-2 text-[11.5px]">
            {reminderNotice}
          </p>
        )}

        {/* Top-right Call Notification Toast (C51 / C51b) */}
        <AnimatePresence>
          {visibleToast && (
            <CallNotificationToast
              variant={visibleToast}
              onDismiss={() => setVisibleToast(null)}
              onSecondaryAction={() => {
                if (visibleToast === "upcoming-10m") {
                  setReminderNotice("We'll remind you again in 5 minutes.");
                }
                setVisibleToast(null);
              }}
              onPrimaryAction={() => onJoinCall(visibleToast)}
            />
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
