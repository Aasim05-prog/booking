import { motion } from "motion/react";

interface LandingPageProps {
  onOpenAuth: () => void;
  isModalOpen?: boolean;
}

const NAV_ITEMS = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"] as const;

export function LandingPage({ onOpenAuth, isModalOpen = false }: LandingPageProps) {
  return (
    <div
      className="min-h-screen bg-white flex flex-col"
      aria-hidden={isModalOpen || undefined}
    >
      {/* Top Navigation */}
      <header className="w-full border-b border-neutral-100 bg-white">
        <div className="max-w-[1160px] mx-auto h-14 px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Left Lo-Fi Logo Placeholder */}
          <div
            className="w-[88px] h-[22px] bg-[#bdbdbd] rounded-[2px] shrink-0"
            aria-label="Logo placeholder"
          />

          {/* Center Navigation Links */}
          <nav className="hidden sm:flex items-center gap-7" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={(e) => e.preventDefault()}
                className="text-[12px] font-normal text-[#737377] hover:text-[#18181b] transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right Auth Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenAuth}
              className="text-[12px] font-medium text-[#18181b] hover:text-neutral-600 transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <motion.button
              type="button"
              onClick={onOpenAuth}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="bg-[#18181b] hover:bg-[#27272a] text-white text-[12px] font-medium px-3.5 py-2 rounded-[6px] transition-colors cursor-pointer"
            >
              Join as a Creator
            </motion.button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center px-5 pt-16 sm:pt-20 pb-16 text-center">
        <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.08em] uppercase text-[#8a8a90] mb-3.5">
          PLACEHOLDER EYEBROW TEXT
        </p>

        <h1 className="text-[34px] sm:text-[42px] font-bold leading-[1.15] tracking-[-0.025em] text-[#222226] max-w-[540px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>

        <p className="mt-4 text-[13px] sm:text-[14px] leading-[1.6] text-[#7c7c82] max-w-[440px]">
          Placeholder supporting copy for the dummy landing page. This text
          stands in for real messaging until content is finalized.
        </p>

        {/* Hero CTA Buttons */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <motion.button
            type="button"
            onClick={onOpenAuth}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="bg-[#4b4b50] hover:bg-[#3a3a3f] text-white text-[12px] font-medium px-5 py-2.5 rounded-[5px] transition-colors cursor-pointer"
          >
            Get Started
          </motion.button>
          <button
            type="button"
            onClick={() => {
              const placeholder = document.getElementById("hero-image-placeholder");
              placeholder?.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            className="bg-white hover:bg-neutral-50 text-[#52525b] border border-[#d4d4d8] text-[12px] font-medium px-5 py-2.5 rounded-[5px] transition-colors cursor-pointer"
          >
            Learn More
          </button>
        </div>

        {/* Image Placeholder Block */}
        <div
          id="hero-image-placeholder"
          className="mt-10 w-full max-w-[780px] aspect-[16/9] min-h-[280px] sm:min-h-[380px] bg-[#dcdcdc] flex items-center justify-center"
        >
          <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#8e8e93]">
            IMAGE PLACEHOLDER
          </span>
        </div>
      </main>
    </div>
  );
}
