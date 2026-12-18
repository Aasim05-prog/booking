import type { ReactNode } from "react";
import {
  AnalyticsIcon,
  BoltIcon,
  BookOpenIcon,
  BrandsIcon,
  CalendarIcon,
  ChevronRightIcon,
  HomeIcon,
  MessagesIcon,
  SchedulePostIcon,
  WalletIcon,
} from "./DashboardIcons";

export type DashboardNavId =
  | "home"
  | "bookings"
  | "messages"
  | "analytics"
  | "brands"
  | "dm"
  | "scheduling"
  | "wallet"
  | "learn";

interface DashboardLayoutProps {
  username: string;
  activeNav?: DashboardNavId;
  onOpenWebsitePreview: () => void;
  onSelectNav?: (nav: DashboardNavId) => void;
  children: ReactNode;
}

export function DashboardLayout({
  username,
  activeNav = "bookings",
  onOpenWebsitePreview,
  onSelectNav,
  children,
}: DashboardLayoutProps) {
  const displayHandle = username.trim() || "aanya";

  const renderNavItem = (
    id: DashboardNavId,
    label: string,
    icon: ReactNode,
    badgeCount?: number,
  ) => {
    const isActive = activeNav === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelectNav?.(id)}
        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-[8px] text-[12.5px] transition-colors cursor-pointer ${
          isActive
            ? "bg-white text-[#18181b] font-medium border border-[#e4e4e7] shadow-2xs"
            : "text-[#52525b] hover:text-[#18181b] hover:bg-white/60 border border-transparent"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <span className={isActive ? "text-[#18181b]" : "text-[#71717a]"}>
            {icon}
          </span>
          <span className="truncate">{label}</span>
        </span>
        {badgeCount !== undefined && (
          <span className="w-4 h-4 rounded-full bg-[#dc2626] text-white text-[10px] font-semibold flex items-center justify-center shrink-0">
            {badgeCount}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Left Sidebar */}
      <aside className="w-full lg:w-[232px] shrink-0 bg-[#f7f7f8] border-b lg:border-b-0 lg:border-r border-[#e8e8ec] p-4 flex flex-col justify-between">
        <div>
          {/* Brand */}
          <div className="flex items-center gap-2.5 px-1">
            <span
              className="w-5 h-5 rounded-[5px] bg-[#18181b] shrink-0"
              aria-hidden="true"
            />
            <span className="text-[13.5px] font-semibold text-[#18181b] tracking-[-0.01em]">
              Creators.app
            </span>
          </div>

          {/* YOUR WEBSITE */}
          <div className="mt-5">
            <p className="px-1 text-[9.5px] font-semibold tracking-[0.06em] uppercase text-[#8a8a90]">
              YOUR WEBSITE
            </p>
            <button
              type="button"
              onClick={onOpenWebsitePreview}
              className="mt-2 w-full rounded-[10px] bg-white border border-[#e4e4e7] hover:border-[#d4d4d8] px-2.5 py-2 flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="w-6 h-6 rounded-full bg-[#18181b] text-white text-[10px] font-semibold flex items-center justify-center shrink-0">
                  AK
                </span>
                <span className="text-[11.5px] font-medium text-[#18181b] truncate">
                  creators.app/{displayHandle}
                </span>
              </span>
              <ChevronRightIcon className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
            </button>
          </div>

          {/* OVERVIEW */}
          <div className="mt-5">
            <p className="px-1 mb-1.5 text-[9.5px] font-semibold tracking-[0.06em] uppercase text-[#8a8a90]">
              OVERVIEW
            </p>
            <div className="space-y-0.5">
              {renderNavItem("home", "Home", <HomeIcon className="w-4 h-4" />)}
              {renderNavItem(
                "bookings",
                "Bookings",
                <CalendarIcon className="w-4 h-4" />,
              )}
              {renderNavItem(
                "messages",
                "Messages",
                <MessagesIcon className="w-4 h-4" />,
              )}
              {renderNavItem(
                "analytics",
                "Analytics",
                <AnalyticsIcon className="w-4 h-4" />,
              )}
            </div>
          </div>

          {/* MAIN */}
          <div className="mt-5">
            <p className="px-1 mb-1.5 text-[9.5px] font-semibold tracking-[0.06em] uppercase text-[#8a8a90]">
              MAIN
            </p>
            <div className="space-y-0.5">
              {renderNavItem(
                "brands",
                "Brands & Work",
                <BrandsIcon className="w-4 h-4" />,
                3,
              )}
              {renderNavItem(
                "dm",
                "DM Automation",
                <BoltIcon className="w-4 h-4" />,
              )}
              {renderNavItem(
                "scheduling",
                "Scheduling Posts",
                <SchedulePostIcon className="w-4 h-4" />,
              )}
            </div>
          </div>

          {/* MORE */}
          <div className="mt-5">
            <p className="px-1 mb-1.5 text-[9.5px] font-semibold tracking-[0.06em] uppercase text-[#8a8a90]">
              MORE
            </p>
            <div className="space-y-0.5">
              {renderNavItem(
                "wallet",
                "Wallet & Earnings",
                <WalletIcon className="w-4 h-4" />,
              )}
              {renderNavItem(
                "learn",
                "Learn & Earn",
                <BookOpenIcon className="w-4 h-4" />,
              )}
            </div>
          </div>
        </div>

        {/* Bottom Profile Pill */}
        <div className="mt-6 rounded-[10px] bg-white border border-[#e4e4e7] px-2.5 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-full bg-[#18181b] text-white text-[10px] font-semibold flex items-center justify-center shrink-0">
              KD
            </span>
            <div className="min-w-0 text-left">
              <p className="text-[11.5px] font-semibold text-[#18181b] truncate">
                Karina Dang
              </p>
              <p className="text-[10px] text-[#71717a] truncate">
                karinadang.design@gmai...
              </p>
            </div>
          </div>
          <span
            className="text-[10px] text-[#71717a] leading-none shrink-0"
            aria-hidden="true"
          >
            ⌃
            <br />⌄
          </span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 bg-white pb-20">{children}</main>
    </div>
  );
}
