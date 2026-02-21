"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// ── Types ─────────────────────────────────────────────────────────────────────
interface CtaButton {
  label: string;
  whatsappMessage: string;
}

interface FinalCtaData {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  primaryCta: CtaButton;
  secondaryCta: CtaButton;
}

interface ContactData {
  whatsapp: string;
  message: string;
}

export interface FinalCtaProps {
  data: FinalCtaData;
  contact: ContactData;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function FinalCta({ data, contact }: FinalCtaProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const primaryLink  = buildWhatsAppLink(contact.whatsapp, data.primaryCta.whatsappMessage);
  const secondaryLink = buildWhatsAppLink(contact.whatsapp, data.secondaryCta.whatsappMessage);

  return (
    <section
      id={data.id}
      ref={ref}
      className="relative bg-[#080C11] text-white overflow-hidden py-16 lg:py-24"
    >
      {/* Top border glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--accent, #3B82F6), transparent)",
        }}
      />

      {/* Radial ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, var(--accent-muted, rgba(59,130,246,0.14)), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto"
        >
          {/* Kicker */}
          <motion.span
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--accent, #3B82F6)" }}
          >
            {data.kicker}
          </motion.span>

          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight"
          >
            {data.title}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="text-base md:text-lg text-white/55 leading-relaxed"
          >
            {data.subtitle}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <Button
                asChild
                size="lg"
                className="font-semibold rounded-full px-10 border-0 shadow-lg"
                style={{
                  backgroundColor: "var(--accent, #3B82F6)",
                  color: "var(--accent-foreground, #fff)",
                }}
              >
                <a href={primaryLink} target="_blank" rel="noopener noreferrer">
                  {data.primaryCta.label}
                </a>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <Button
                asChild
                size="lg"
                variant="outline"
                className="font-semibold rounded-full px-10 border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/40 hover:text-white"
              >
                <a href={secondaryLink} target="_blank" rel="noopener noreferrer">
                  {data.secondaryCta.label}
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
