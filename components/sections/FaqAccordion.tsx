"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_CATEGORIES, FAQ_DATA, FaqCategory } from "@/data/faq";
import { MOTION_TOKENS } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  surface?: "light" | "dark";
  defaultCategory?: "All" | FaqCategory;
  showCategoryTabs?: boolean;
  maxItems?: number;
}

export function FaqAccordion({
  surface = "light",
  defaultCategory = "All",
  showCategoryTabs = true,
  maxItems,
}: FaqAccordionProps) {
  const [category, setCategory] = useState<"All" | FaqCategory>(defaultCategory);
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  const items = useMemo(() => {
    const filtered =
      category === "All"
        ? FAQ_DATA
        : FAQ_DATA.filter((item) => item.category === category);
    return typeof maxItems === "number" ? filtered.slice(0, maxItems) : filtered;
  }, [category, maxItems]);

  const isDark = surface === "dark";

  return (
    <div className="space-y-6">
      {showCategoryTabs && (
        <div className="flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "bg-accent text-[#FAF1E8]"
                    : isDark
                      ? "border border-[#FAF1E8]/20 text-[#FAF1E8]/75 hover:border-[#FAF1E8]/50 hover:text-[#FAF1E8]"
                      : "border border-[#2E2320]/20 text-[#2E2320]/75 hover:border-[#2E2320]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div
        className={cn(
          "divide-y rounded-3xl border",
          isDark
            ? "divide-[#FAF1E8]/15 border-[#FAF1E8]/15 bg-[#0d0c10]"
            : "divide-[#2E2320]/15 border-[#2E2320]/15 bg-[#FAF1E8]"
        )}
      >
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-7 sm:py-6"
              >
                <div className="space-y-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-highlight">
                    {item.category}
                  </span>
                  <h3
                    className={cn(
                      "font-display text-lg font-bold leading-snug tracking-tight sm:text-xl",
                      isDark ? "text-[#FAF1E8]" : "text-[#2E2320]"
                    )}
                  >
                    {item.question}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-300",
                    isOpen && "rotate-45 border-accent bg-accent text-[#FAF1E8]",
                    !isOpen &&
                      (isDark
                        ? "border-[#FAF1E8]/25 text-[#FAF1E8]/75"
                        : "border-[#2E2320]/25 text-[#2E2320]/75")
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: MOTION_TOKENS.easings.enter }}
                    className="overflow-hidden"
                  >
                    <p
                      className={cn(
                        "max-w-[70ch] px-5 pb-6 text-sm leading-relaxed sm:px-7 sm:text-base",
                        isDark ? "text-[#FAF1E8]/75" : "text-[#2E2320]/80"
                      )}
                    >
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
