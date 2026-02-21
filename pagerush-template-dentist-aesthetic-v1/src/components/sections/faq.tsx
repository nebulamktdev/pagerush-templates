"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircleQuestion, Stethoscope, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// ── Types ─────────────────────────────────────────────────────────────────────
interface FaqItem {
  q: string;
  a: string;
}

interface FaqData {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
  cta: {
    label: string;
    whatsappMessage: string;
  };
}

interface ContactData {
  whatsapp: string;
  message: string;
}

export interface FaqProps {
  data: FaqData;
  contact: ContactData;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function Faq({ data, contact }: FaqProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const bodyRef   = useRef<HTMLDivElement>(null);
  const ctaRef    = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const bodyInView   = useInView(bodyRef,   { once: true, margin: "-60px" });
  const ctaInView    = useInView(ctaRef,    { once: true, margin: "-60px" });

  const whatsappLink = buildWhatsAppLink(contact.whatsapp, data.cta.whatsappMessage);

  return (
    <section
      id={data.id}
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

      {/* Ambient glow center */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, var(--accent-muted, rgba(59,130,246,0.12)) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-14">

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <motion.div
          ref={headerRef}
          variants={staggerChildren}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="flex flex-col items-center gap-4 text-center"
        >
          {/* Original "assistant" avatar — stylised icon, no real person */}
          <motion.div
            variants={fadeUp}
            className="relative w-16 h-16 flex items-center justify-center"
          >
            {/* Outer pulse ring */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full opacity-30"
              style={{ backgroundColor: "var(--accent, #3B82F6)" }}
              animate={{ scale: [1, 1.35, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Inner circle */}
            <div
              className="relative w-14 h-14 rounded-full flex items-center justify-center border"
              style={{
                backgroundColor: "var(--accent-muted, rgba(59,130,246,0.15))",
                borderColor: "var(--accent, #3B82F6)",
              }}
            >
              <Stethoscope
                size={24}
                style={{ color: "var(--accent, #3B82F6)" }}
                aria-hidden="true"
              />
              {/* Small chat bubble badge */}
              <div
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "var(--accent, #3B82F6)" }}
                aria-hidden="true"
              >
                <MessageCircleQuestion size={10} className="text-white" />
              </div>
            </div>
          </motion.div>

          <motion.span
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--accent, #3B82F6)" }}
          >
            {data.kicker}
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight"
          >
            {data.title}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-base md:text-lg text-white/55 leading-relaxed max-w-xl"
          >
            {data.subtitle}
          </motion.p>
        </motion.div>

        {/* ── Accordion ───────────────────────────────────────────────────── */}
        <motion.div
          ref={bodyRef}
          variants={staggerChildren}
          initial="hidden"
          animate={bodyInView ? "visible" : "hidden"}
        >
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {data.items.map((item, i) => (
              <motion.div key={item.q} variants={fadeUp} custom={i}>
                <AccordionItem
                  value={`item-${i}`}
                  className="border-0 rounded-2xl overflow-hidden bg-white/[0.03] hover:bg-white/[0.055] transition-colors duration-300"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <AccordionTrigger
                    className="px-5 py-4 text-sm md:text-base font-semibold text-white hover:no-underline hover:text-white data-[state=open]:text-white [&[data-state=open]>svg]:rotate-180"
                    style={{
                      // accent the chevron when open
                    }}
                  >
                    <span className="flex items-center gap-3 text-left">
                      {/* Index dot */}
                      <span
                        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
                        style={{
                          backgroundColor: "var(--accent-muted, rgba(59,130,246,0.15))",
                          color: "var(--accent, #3B82F6)",
                        }}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      {item.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5 pt-0">
                    <p className="text-sm md:text-base text-white/55 leading-relaxed pl-9">
                      {item.a}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* ── CTA block ───────────────────────────────────────────────────── */}
        <motion.div
          ref={ctaRef}
          variants={fadeUp}
          initial="hidden"
          animate={ctaInView ? "visible" : "hidden"}
          className="relative rounded-3xl overflow-hidden p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
          }}
        >
          {/* Background accent glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 100% at 0% 50%, var(--accent, #3B82F6), transparent)",
            }}
          />

          <div className="relative flex flex-col gap-1.5 text-center sm:text-left">
            <p className="text-lg md:text-xl font-bold text-white leading-snug">
              Ainda tem dúvidas?
            </p>
            <p className="text-sm text-white/50">
              Converse com nossa equipe e tire todas as dúvidas antes de decidir.
            </p>
          </div>

          <div className="relative flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full sm:w-auto">
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto font-semibold rounded-full px-7 border-0 shadow-lg"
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
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto font-semibold rounded-full px-7 border-white/20 text-white bg-transparent hover:bg-white/10 hover:border-white/35 hover:text-white gap-2 justify-center"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
