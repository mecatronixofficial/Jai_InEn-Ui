"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FaTimes } from "react-icons/fa";

import { api, type BannerApi } from "@/lib/api";
import { useUI } from "@/store";

export default function OpeningSpecialCard() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [card, setCard] = useState<BannerApi | null>(null);
  const dismissed = useUI((s) => s.openingCardDismissed);
  const dismiss = useUI((s) => s.dismissOpeningCard);

  useEffect(() => {
    setMounted(true);
    api.publicOpeningCard().then((data) => setCard(data[0] ?? null)).catch(() => {});
  }, []);

  // Open after a delay so it doesn't fight with hero animations
  useEffect(() => {
    if (!mounted || !card || dismissed) return;
    const t = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(t);
  }, [mounted, card, dismissed]);

  if (!mounted || !card) return null;
  if (pathname.startsWith("/admin")) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/60 backdrop-blur-sm p-4"
          onClick={() => {
            dismiss();
            setVisible(false);
          }}
        >
          <motion.div
            initial={{ scale: 0.92, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 30, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid md:grid-cols-2 max-w-3xl w-full overflow-hidden rounded-2xl bg-cream-50 shadow-warm"
          >
            <button
              type="button"
              onClick={() => {
                dismiss();
                setVisible(false);
              }}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 hover:bg-white text-ink shadow-soft"
            >
              <FaTimes className="h-3.5 w-3.5" />
            </button>

            {/* Image side */}
            <div className="relative aspect-square md:aspect-auto md:min-h-[420px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />
              {card.badge && (
                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-gold text-cream-50 px-3 py-1.5 text-[10px] uppercase tracking-widest-x font-bold">
                  {card.badge}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="relative flex flex-col justify-center bg-cream-50 p-5 weave-bg md:p-6">
              <div className="text-[11px] uppercase tracking-widest-x text-gold-dark font-semibold">
                {card.title}
              </div>
              <h2 className="display mt-3 text-[24px] font-semibold leading-tight text-[#374151] md:text-[28px] lg:text-[32px]">
                {card.subtitle}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-soft md:text-[15px] lg:text-[16px]">
                {card.description}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={card.ctaHref}
                  onClick={() => {
                    dismiss();
                    setVisible(false);
                  }}
                  className="btn-primary"
                >
                  {card.ctaLabel}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    dismiss();
                    setVisible(false);
                  }}
                  className="btn-ghost"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
