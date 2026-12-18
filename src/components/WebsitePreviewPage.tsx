import { useState } from "react";
import { motion } from "motion/react";
import { SAMPLE_PORTRAIT_DATA_URL } from "../assets/samplePortrait";
import { CardTicketIcon, ImageIcon, LinkChainIcon } from "./Icons";

type ThemeColorId = "purple" | "charcoal" | "orange" | "red";
type ThemeFontId = "Geist" | "Figtree" | "DM Sans" | "Urbanist";

interface WebsitePreviewPageProps {
  username: string;
  fullName: string;
  avatarUrl: string | null;
  onCompleteWebsite: () => void;
  onSkipToDashboard: () => void;
}

const COLOR_OPTIONS: ReadonlyArray<{
  id: ThemeColorId;
  label: string;
  hex: string;
  hoverHex: string;
  promoGradient: string;
}> = [
  {
    id: "purple",
    label: "Purple",
    hex: "#5b25f5",
    hoverHex: "#4b1bd6",
    promoGradient: "linear-gradient(135deg, #2d1b69 0%, #5b25f5 48%, #111118 100%)",
  },
  {
    id: "charcoal",
    label: "Charcoal",
    hex: "#09090b",
    hoverHex: "#27272a",
    promoGradient: "linear-gradient(135deg, #27272a 0%, #18181b 55%, #09090b 100%)",
  },
  {
    id: "orange",
    label: "Orange",
    hex: "#ff4f00",
    hoverHex: "#e04600",
    promoGradient: "linear-gradient(135deg, #5c1f06 0%, #c83e04 52%, #181312 100%)",
  },
  {
    id: "red",
    label: "Red",
    hex: "#e62e25",
    hoverHex: "#cc251d",
    promoGradient: "linear-gradient(135deg, #5a1212 0%, #b8211b 52%, #181111 100%)",
  },
];

const FONT_OPTIONS: ReadonlyArray<{ id: ThemeFontId; family: string }> = [
  { id: "Geist", family: "'Geist', Inter, sans-serif" },
  { id: "Figtree", family: "'Figtree', Inter, sans-serif" },
  { id: "DM Sans", family: "'DM Sans', Inter, sans-serif" },
  { id: "Urbanist", family: "'Urbanist', Inter, sans-serif" },
];

const HIGHLIGHT_ITEMS = ["Yoga", "Classes", "Studio", "Retreat", "Travel", "Q&A"] as const;

export function WebsitePreviewPage({
  username,
  fullName,
  avatarUrl,
  onCompleteWebsite,
  onSkipToDashboard,
}: WebsitePreviewPageProps) {
  const [selectedColor, setSelectedColor] = useState<ThemeColorId>("purple");
  const [selectedFont, setSelectedFont] = useState<ThemeFontId>("Geist");
  const [activeFeedFilter, setActiveFeedFilter] = useState<"All" | "Members Only" | "Public">("All");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const activeTheme =
    COLOR_OPTIONS.find((item) => item.id === selectedColor) ?? COLOR_OPTIONS[0];
  const activeFont =
    FONT_OPTIONS.find((item) => item.id === selectedFont) ?? FONT_OPTIONS[0];

  const displayHandle = username.trim() || "aanya";
  const displayName = fullName.trim() || "Maya Chen";
  const displayAvatar = avatarUrl || SAMPLE_PORTRAIT_DATA_URL;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-white px-4 sm:px-8 pt-10 pb-20"
    >
      <div className="max-w-[1060px] mx-auto">
        {/* Top Heading */}
        <header className="text-center">
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#18181b]">
            Here's your website
          </h1>
          <p className="mt-1.5 text-[13px] text-[#71717a]">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        {/* Main 2-Column Workspace */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.58fr_1fr] gap-6 items-start">
          {/* Left Column: Live Browser Preview + Bottom CTAs */}
          <div>
            <div
              className="rounded-[12px] border border-[#e4e4e7] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.06)] overflow-hidden"
              style={{ fontFamily: activeFont.family }}
            >
              {/* Browser Window Chrome */}
              <div className="h-9 bg-[#f4f4f5] border-b border-[#e4e4e7] px-3.5 flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                </div>
                <div className="bg-white border border-[#e4e4e7] rounded-full px-3 py-0.5 text-[10px] text-[#71717a]">
                  creators.app/{displayHandle}
                </div>
              </div>

              {/* Previewed Creator Website Top Nav */}
              <div className="h-11 px-4 border-b border-[#f0f0f2] flex items-center justify-between bg-white">
                <div className="flex items-center gap-5 text-[10.5px]">
                  <span className="font-semibold text-[#18181b] border-b-2 border-[#18181b] py-3">
                    Home
                  </span>
                  <span className="text-[#71717a] py-3">Exclusive</span>
                </div>
                <div className="flex items-center gap-2.5 text-[10px]">
                  <span className="font-medium text-[#3f3f46]">Log In</span>
                  <span
                    className="px-2.5 py-1 rounded-[5px] text-white font-medium transition-colors"
                    style={{ backgroundColor: activeTheme.hex }}
                  >
                    Join
                  </span>
                  <span
                    className="w-5 h-5 rounded-[4px] border border-[#e4e4e7] flex items-center justify-center text-[#71717a] text-[9px]"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
              </div>

              {/* Previewed Creator Website 3-Column Body */}
              <div className="p-4 grid grid-cols-1 md:grid-cols-[175px_1fr_165px] gap-3.5 bg-white">
                {/* Preview Left Sidebar: Creator Card + Highlights */}
                <div className="space-y-2.5">
                  <div className="rounded-[10px] border border-[#eceae4] bg-[#faf9f6] overflow-hidden pb-3">
                    {/* Sunset Yoga Cover Illustration */}
                    <div className="h-[115px] relative overflow-hidden bg-gradient-to-b from-[#d8c7c4] via-[#f0c7a8] to-[#c79374]">
                      <svg
                        viewBox="0 0 200 120"
                        className="w-full h-full object-cover"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#9aa7b8" />
                            <stop offset="45%" stopColor="#f3c5a2" />
                            <stop offset="80%" stopColor="#e89a78" />
                            <stop offset="100%" stopColor="#9c7a69" />
                          </linearGradient>
                        </defs>
                        <rect width="200" height="120" fill="url(#sunsetSky)" />
                        <circle cx="132" cy="56" r="18" fill="#ffe7c2" opacity="0.7" />
                        <rect y="84" width="200" height="36" fill="#5e4b45" opacity="0.35" />
                        {/* Yoga Silhouette */}
                        <circle cx="96" cy="40" r="6.5" fill="#18181b" />
                        <path
                          d="M95 47 L88 73 L74 96 M88 73 L114 82 L120 98 M93 52 L114 34 M93 52 L75 62"
                          stroke="#18181b"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </svg>
                    </div>

                    {/* Overlapping Avatar */}
                    <div className="-mt-6 flex justify-center relative z-10">
                      <div
                        className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1"
                        style={{ ["--tw-ring-color" as string]: activeTheme.hex }}
                      >
                        <img
                          src={displayAvatar}
                          alt={displayName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Name & Bio */}
                    <div className="px-3 mt-1.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-[11px] font-semibold text-[#18181b]">
                          {displayName}
                        </span>
                        <span className="text-[9px] text-[#71717a]" aria-hidden="true">
                          ✓
                        </span>
                      </div>
                      <p className="mt-1 text-[8px] leading-[1.4] text-[#71717a] text-left">
                        Yoga teacher &amp; wellness coach. Slow living advocate
                        sharing what's helping me build a life that feels good,
                        one mindful step at a time.{" "}
                        <span className="font-semibold text-[#18181b]">see more</span>
                      </p>

                      {/* Action Buttons */}
                      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                        <span
                          className="py-1.5 px-1.5 rounded-[5px] text-white text-[8px] font-medium text-center transition-colors"
                          style={{ backgroundColor: activeTheme.hex }}
                        >
                          Send Enquiry
                        </span>
                        <span className="py-1.5 px-1.5 rounded-[5px] bg-white border border-[#e4e4e7] text-[#18181b] text-[8px] font-medium text-center">
                          Connect ⌄
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Card */}
                  <div className="rounded-[10px] border border-[#eceae4] bg-[#faf9f6] p-2.5">
                    <p className="text-[9px] font-semibold text-[#18181b] mb-2">
                      Highlights
                    </p>
                    <div className="grid grid-cols-6 gap-1">
                      {HIGHLIGHT_ITEMS.map((item) => (
                        <div key={item} className="text-center">
                          <div className="aspect-square rounded-[4px] bg-[#eceae4]" />
                          <span className="block mt-1 text-[6.5px] text-[#71717a] truncate">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Preview Center Column: Feed */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {(["All", "Members Only", "Public"] as const).map((filter) => {
                      const active = activeFeedFilter === filter;
                      return (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setActiveFeedFilter(filter)}
                          className={`px-2.5 py-1 rounded-full text-[8.5px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#18181b] text-white"
                              : "bg-white border border-[#e4e4e7] text-[#71717a] hover:text-[#18181b]"
                          }`}
                        >
                          {filter}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 text-[9px] font-semibold text-[#18181b]">Recent</p>
                  <p className="mt-1 text-[7.5px] text-[#8a8a90]">Pinned · 1h ago</p>

                  {/* Post 1 Media Grid */}
                  <div className="mt-1.5 grid grid-cols-[1.35fr_1fr] gap-1">
                    <div className="aspect-square rounded-[4px] bg-[#d4d3d0] flex items-center justify-center text-[#8a8a90]">
                      <ImageIcon className="w-4 h-4" />
                    </div>
                    <div className="grid grid-cols-2 grid-rows-2 gap-1">
                      <div className="rounded-[4px] bg-[#d4d3d0] flex items-center justify-center text-[#8a8a90]">
                        <ImageIcon className="w-2.5 h-2.5" />
                      </div>
                      <div className="rounded-[4px] bg-[#d4d3d0] flex items-center justify-center text-[#8a8a90]">
                        <ImageIcon className="w-2.5 h-2.5" />
                      </div>
                      <div className="rounded-[4px] bg-[#d4d3d0] flex items-center justify-center text-[#8a8a90]">
                        <ImageIcon className="w-2.5 h-2.5" />
                      </div>
                      <div className="rounded-[4px] bg-[#27272a] flex items-center justify-center text-white text-[10px] font-semibold">
                        +3
                      </div>
                    </div>
                  </div>
                  <p className="mt-1.5 text-[8.5px] font-medium text-[#18181b]">
                    Sunday market haul + what's in my studio bag this week
                  </p>

                  {/* Post 2 Thread */}
                  <div className="mt-3 pt-2.5 border-t border-[#f4f4f5]">
                    <p className="text-[7.5px] text-[#8a8a90]">Thread</p>
                    <p className="mt-1 text-[8px] leading-[1.45] text-[#3f3f46]">
                      Three things I wish someone told me before my first year of
                      teaching yoga: your body will not look like your students'
                      bodies, rest is a practice not a reward, and the...{" "}
                      <span className="font-semibold text-[#18181b]">see more</span>
                    </p>
                  </div>

                  {/* Post 3 Image */}
                  <div className="mt-3 pt-2.5 border-t border-[#f4f4f5]">
                    <p className="text-[7.5px] text-[#8a8a90]">Image</p>
                    <div className="mt-1.5 grid grid-cols-[1.35fr_1fr] gap-1">
                      <div className="aspect-square rounded-[4px] bg-[#d4d3d0] flex items-center justify-center text-[#8a8a90]">
                        <ImageIcon className="w-4 h-4" />
                      </div>
                      <div className="grid grid-rows-2 gap-1">
                        <div className="rounded-[4px] bg-[#d4d3d0] flex items-center justify-center text-[#8a8a90]">
                          <ImageIcon className="w-3 h-3" />
                        </div>
                        <div className="rounded-[4px] bg-[#d4d3d0] flex items-center justify-center text-[#8a8a90]">
                          <ImageIcon className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                    <p className="mt-1.5 text-[8.5px] font-medium text-[#18181b]">
                      Studio shoot
                    </p>
                    <p className="text-[7px] text-[#a1a1aa]">18h ago</p>
                  </div>
                </div>

                {/* Preview Right Sidebar: Live Q&A + Subscriptions */}
                <div className="space-y-3">
                  {/* Live Q&A Card */}
                  <div>
                    <div
                      className="rounded-[10px] p-3 text-white relative overflow-hidden"
                      style={{ background: activeTheme.promoGradient }}
                    >
                      <span className="inline-block px-1.5 py-0.5 rounded-[4px] bg-white/15 text-[6.5px] font-semibold tracking-wide uppercase">
                        LIVE Q&amp;A / UPCOMING
                      </span>
                      <p className="mt-6 text-[10px] font-semibold leading-[1.3]">
                        Live Q&amp;A: Building a Slow Morning Routine
                      </p>
                      <p className="mt-1 text-[7px] text-white/70">
                        Tuesday, Mar 18 · 6:00 PM
                      </p>
                      <span className="mt-2.5 inline-block bg-white text-[#18181b] text-[7.5px] font-semibold px-2.5 py-1 rounded-full">
                        Get Reminder
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#18181b]" />
                      <span className="w-1 h-1 rounded-full bg-[#d4d4d8]" />
                      <span className="w-1 h-1 rounded-full bg-[#d4d4d8]" />
                    </div>
                  </div>

                  {/* Subscriptions */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-semibold text-[#18181b]">
                        Subscriptions
                      </span>
                      <span className="text-[7.5px] font-medium text-[#71717a]">
                        View All &gt;
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="rounded-[8px] border border-[#eceae4] bg-[#faf9f6] p-2.5">
                        <p className="text-[8.5px] font-medium text-[#52525b]">
                          Community
                        </p>
                        <p className="mt-0.5 text-[12px] font-bold text-[#18181b]">
                          ₹199
                          <span className="text-[8px] font-normal text-[#71717a]">
                            /mo
                          </span>
                        </p>
                        <p className="mt-0.5 text-[7px] text-[#8a8a90]">
                          Community posts &amp; chats
                        </p>
                        <span
                          className="mt-2 block w-full py-1.5 rounded-[5px] text-white text-[8px] font-medium text-center transition-colors"
                          style={{ backgroundColor: activeTheme.hex }}
                        >
                          Subscribe
                        </span>
                      </div>

                      <div className="rounded-[8px] border border-[#eceae4] bg-[#faf9f6] p-2.5">
                        <p className="text-[8.5px] font-medium text-[#52525b]">
                          Inner Circle
                        </p>
                        <p className="mt-0.5 text-[12px] font-bold text-[#18181b]">
                          ₹599
                          <span className="text-[8px] font-normal text-[#71717a]">
                            /mo
                          </span>
                        </p>
                        <p className="mt-0.5 text-[7px] text-[#8a8a90]">
                          Everything + 1:1 access
                        </p>
                        <span
                          className="mt-2 block w-full py-1.5 rounded-[5px] text-white text-[8px] font-medium text-center transition-colors"
                          style={{ backgroundColor: activeTheme.hex }}
                        >
                          Subscribe
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={() => {
                  setStatusMessage(
                    `Website published at creators.app/${displayHandle} (${activeTheme.label}, ${selectedFont}).`,
                  );
                  onCompleteWebsite();
                }}
                whileHover={{ backgroundColor: activeTheme.hoverHex }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.15 }}
                style={{ backgroundColor: activeTheme.hex }}
                className="px-5 py-2.5 rounded-[8px] text-white text-[12.5px] font-medium cursor-pointer"
              >
                Complete Building the Website
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  setStatusMessage("Skipped straight to Creator Dashboard.");
                  onSkipToDashboard();
                }}
                className="px-5 py-2.5 rounded-[8px] bg-[#f4f4f5] hover:bg-[#e4e4e7] border border-[#e4e4e7] text-[#3f3f46] text-[12.5px] font-medium transition-colors cursor-pointer"
              >
                Skip to Dashboard
              </button>
            </div>

            {statusMessage && (
              <p className="mt-3 text-[12px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-[8px] px-3.5 py-2 inline-block">
                {statusMessage}
              </p>
            )}
          </div>

          {/* Right Column: Make it yours + Value Props */}
          <div className="space-y-4">
            {/* Customize Card */}
            <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-[#18181b]">
                Make it yours
              </h2>
              <p className="mt-1 text-[12px] text-[#71717a]">
                Pick a look for your site. You can change this anytime.
              </p>

              {/* Color Picker */}
              <div className="mt-5">
                <p className="text-[11.5px] font-medium text-[#52525b]">Color</p>
                <div className="mt-3 flex items-center gap-4">
                  {COLOR_OPTIONS.map((option) => {
                    const isSelected = selectedColor === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedColor(option.id)}
                        className="flex flex-col items-center gap-1.5 cursor-pointer group"
                      >
                        <span
                          className={`w-8 h-8 rounded-full transition-all ${
                            isSelected
                              ? "ring-2 ring-offset-2 ring-[#18181b]"
                              : "group-hover:scale-105"
                          }`}
                          style={{ backgroundColor: option.hex }}
                        />
                        <span className="text-[10.5px] text-[#52525b]">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Picker */}
              <div className="mt-5">
                <p className="text-[11.5px] font-medium text-[#52525b]">Font</p>
                <div className="mt-2.5 space-y-2">
                  {FONT_OPTIONS.map((font) => {
                    const isSelected = selectedFont === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => setSelectedFont(font.id)}
                        style={{ fontFamily: font.family }}
                        className={`w-full h-[42px] px-3.5 rounded-[8px] flex items-center gap-3 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#f0efec] border-[1.5px] border-[#18181b] text-[#18181b]"
                            : "bg-[#f4f3f0] border border-transparent hover:border-[#d4d4d8] text-[#52525b]"
                        }`}
                      >
                        <span className="text-[13px] font-medium">Aa</span>
                        <span className="text-[12.5px] font-medium">{font.id}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Feature Checklist Card */}
            <div className="rounded-[12px] border border-[#e4e4e7] bg-white px-5 py-4 space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-3 text-[12px] text-[#52525b]">
                <ImageIcon className="w-4 h-4 text-[#71717a] shrink-0" />
                <span>Post exclusive content for your subscribers</span>
              </div>
              <div className="flex items-center gap-3 text-[12px] text-[#52525b]">
                <CardTicketIcon className="w-4 h-4 text-[#71717a] shrink-0" />
                <span>Sell memberships &amp; one-off unlocks</span>
              </div>
              <div className="flex items-center gap-3 text-[12px] text-[#52525b]">
                <LinkChainIcon className="w-4 h-4 text-[#71717a] shrink-0" />
                <span>Replace every other bio link with this one</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
