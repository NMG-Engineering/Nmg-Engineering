"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";

/**
 * Single floating sticky CTA widget that appears after 30% scroll.
 * Dismissible, WCAG >=44px touch targets, WhatsApp link without repeating
 * phone digits outside the footer.
 */
export function StickyCta() {
  const shouldReduceMotion = useReducedMotionSafe();
  const [visible, setVisible] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      const scrollable = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const ratio = window.scrollY / scrollable;
      setVisible(ratio >= 0.3);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || dismissed) {
    return null;
  }

  const content = (
    <div
      role="region"
      aria-label="Quick quotation bar"
      data-sticky-cta="visible"
      data-reduced-motion={shouldReduceMotion ? "true" : "false"}
      className="fixed right-3 bottom-3 left-3 z-40 flex items-center justify-between gap-2 rounded-2xl border border-white/20 bg-navy/95 p-2 text-white shadow-2xl backdrop-blur-md md:right-5 md:bottom-5 md:left-auto md:max-w-md md:px-3"
    >
      <a
        href="https://wa.me/9779844377399"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-solar-gold transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
      </a>

      <Button asChild size="lg" className="min-h-11 flex-1 whitespace-nowrap">
        <Link href="/request-quotation">
          <span>Request a Quotation</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Button>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss quick quotation bar"
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl text-dark-navy-muted transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );

  if (shouldReduceMotion) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {content}
    </motion.div>
  );
}
