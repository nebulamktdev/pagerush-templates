"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck,
  ScanFace,
  HeartHandshake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// ── Icon map ──────────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  ScanFace,
  HeartHandshake,
  Sparkles,
};

// ── Types ─────────────────────────────────────────────────────────────────────
interface Highlight {
  icon: string;
  title: string;
  text: string;
}

interface WhyChooseData {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  highlights: Highlight[];
  trustLine?: string;
  cta: {
    label: string;
    whatsappMessage: string;
  };
}

interface ContactData {
  whatsapp: string;
  message: string;
}

export interface WhyChooseProps {
  data: WhyChooseData;
  contact: ContactData;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function WhyChoose({ data, contact }: WhyChooseProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const whatsappLink = buildWhatsAppLink(
    contact.whatsapp,
    data.cta.whatsappMessage
  );

  return (
    <section
      id={data.id}
      ref={ref}
      className="relative bg-[#0D1117] text-white overflow-hidden py-16 lg:py-24"
    >
      {/* Subtle top border glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--accent, #3B82F6), transparent)",
        }}
      />

      {/* Ambient glow bottom-left */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[130px] opacity-[0.07] pointer-events-none"
        style={{ backgroundColor: "var(--accent, #3B82F6)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1px_3fr] gap-12 lg:gap-0 items-start">

          {/* ── Left: title block ──────────────────────────────────────── */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col gap-6 lg:pr-16 lg:sticky lg:top-24"
          >
            <motion.div variants={fadeUp}>
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent, #3B82F6)" }}
              >
                {data.kicker}
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight text-white"
            >
              {data.title}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-base md:text-lg text-white/55 leading-relaxed"
            >
              {data.subtitle}
            </motion.p>

            <motion.div
              variants={fadeUp}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="w-fit mt-2 self-center sm:self-start"
            >
              <Button
                asChild
                size="lg"
                className="font-semibold rounded-full px-8 border-0 shadow-lg"
                style={{
                  backgroundColor: "var(--accent, #3B82F6)",
                  color: "var(--accent-foreground, #fff)",
                }}
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  {data.cta.label}
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* ── Center: decorative vertical line (desktop only) ────────── */}
          <div className="hidden lg:flex flex-col items-center self-stretch py-4">
            <div className="flex-1 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            <div
              className="w-2 h-2 rounded-full my-3 flex-shrink-0"
              style={{ backgroundColor: "var(--accent, #3B82F6)" }}
            />
            <div className="flex-1 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
          </div>

          {/* ── Right: highlights list ─────────────────────────────────── */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col gap-4 lg:pl-16"
          >
            {data.highlights.map((item, i) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group flex items-start gap-5 p-5 rounded-2xl border border-white/6 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/12 transition-colors duration-300"
                >
                  {/* Icon container */}
                  <div
                    className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: "var(--accent-muted, rgba(59,130,246,0.15))" }}
                  >
                    {Icon && (
                      <Icon
                        size={20}
                        style={{ color: "var(--accent, #3B82F6)" }}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-1 min-w-0">
                    <h3 className="text-base font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {item.text}
                    </p>
                  </div>

                  {/* Hover accent line */}
                  <div
                    className="hidden lg:block flex-shrink-0 w-0.5 self-stretch rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: "var(--accent, #3B82F6)" }}
                  />
                </motion.div>
              );
            })}
            {/* Trust line */}
            {data.trustLine && (
              <motion.p
                variants={fadeUp}
                className="text-xs text-white/30 text-center lg:text-left pt-1 pl-1"
              >
                {data.trustLine}
              </motion.p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
