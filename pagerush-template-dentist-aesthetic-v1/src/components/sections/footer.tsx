"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, Mail, ArrowUp, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { fadeUp, staggerChildren } from "@/lib/motion";

// ── Types ─────────────────────────────────────────────────────────────────────
interface QuickLink {
  label: string;
  href: string;
}

interface Unit {
  name: string;
  address: string;
  city: string;
  hours: string;
}

interface FooterData {
  brand: {
    name: string;
    description: string;
  };
  quickLinks: QuickLink[];
  units: Unit[];
  contact: {
    whatsapp: string;
    email: string;
  };
  bottom: {
    copyright: string;
    backToTopLabel: string;
  };
}

interface ContactData {
  whatsapp: string;
  message: string;
}

export interface FooterProps {
  data: FooterData;
  contact: ContactData;
  logoText: string;
  logoSub: string;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function Footer({ data, contact, logoText, logoSub }: FooterProps) {
  const year = new Date().getFullYear();
  const copyright = data.bottom.copyright.replace("{year}", String(year));

  const gridRef  = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const gridInView   = useInView(gridRef,   { once: true, margin: "-40px" });
  const bottomInView = useInView(bottomRef, { once: true, margin: "-40px" });

  const whatsappLink = buildWhatsAppLink(
    contact.whatsapp,
    "Olá! Gostaria de agendar uma avaliação na Clínica Aurora Odonto."
  );

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative bg-[#060A0F] text-white overflow-hidden">

      {/* Subtle top border glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--accent, #3B82F6), transparent)",
        }}
      />

      {/* ── Main grid ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <motion.div
          ref={gridRef}
          variants={staggerChildren}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8"
        >

          {/* Col 1 — Branding */}
          <motion.div variants={fadeUp} className="flex flex-col gap-5 lg:col-span-1 items-center sm:items-start">
            {/* Logo */}
            <a href="#" className="flex items-baseline gap-0.5 w-fit select-none">
              <span className="text-xl font-bold tracking-tight text-white">
                {logoText}
              </span>
              <span
                className="text-xl font-bold tracking-tight"
                style={{ color: "var(--accent, #3B82F6)" }}
              >
                {logoSub}
              </span>
            </a>

            <p className="text-sm text-white/50 leading-relaxed max-w-[220px] text-center sm:text-left">
              {data.brand.description}
            </p>

            {/* CTA small */}
            <Button
              asChild
              size="sm"
              className="w-fit rounded-full font-semibold border-0 gap-1.5"
              style={{
                backgroundColor: "var(--accent, #3B82F6)",
                color: "var(--accent-foreground, #fff)",
              }}
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Agendar avaliação
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </Button>
          </motion.div>

          {/* Col 2 — Quick links */}
          <motion.div variants={fadeUp} className="flex flex-col gap-5 items-center sm:items-start">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/35">
              Navegação
            </h3>
            <nav className="flex flex-col gap-2.5 items-center sm:items-start">
              {data.quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/55 hover:text-white transition-colors duration-200 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Col 3 — Units */}
          <motion.div variants={fadeUp} className="flex flex-col gap-5 items-center sm:items-start">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/35">
              Unidades
            </h3>
            <div className="flex flex-col gap-5 items-center sm:items-start">
              {data.units.map((unit) => (
                <div key={unit.name} className="flex flex-col gap-1.5 items-center sm:items-start">
                  <p className="text-sm font-semibold text-white/80">{unit.name}</p>
                  <div className="flex items-start gap-1.5 text-xs text-white/45">
                    <MapPin
                      size={11}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: "var(--accent, #3B82F6)" }}
                      aria-hidden="true"
                    />
                    <span className="text-center sm:text-left">
                      {unit.address}
                      <br />
                      {unit.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-white/45">
                    <Clock
                      size={11}
                      className="flex-shrink-0"
                      style={{ color: "var(--accent, #3B82F6)" }}
                      aria-hidden="true"
                    />
                    {unit.hours}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Col 4 — Contact */}
          <motion.div variants={fadeUp} className="flex flex-col gap-5 items-center sm:items-start">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/35">
              Contato
            </h3>
            <div className="flex flex-col gap-3 items-center sm:items-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/55 hover:text-white transition-colors duration-200 group w-fit"
              >
                <Phone
                  size={13}
                  className="flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ color: "var(--accent, #3B82F6)" }}
                  aria-hidden="true"
                />
                {data.contact.whatsapp}
              </a>
              <a
                href={`mailto:${data.contact.email}`}
                className="flex items-center gap-2.5 text-sm text-white/55 hover:text-white transition-colors duration-200 group w-fit"
              >
                <Mail
                  size={13}
                  className="flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ color: "var(--accent, #3B82F6)" }}
                  aria-hidden="true"
                />
                {data.contact.email}
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Bottom bar ──────────────────────────────────────────────────── */}
        <Separator className="my-8 bg-white/6" />

        <motion.div
          ref={bottomRef}
          variants={fadeUp}
          initial="hidden"
          animate={bottomInView ? "visible" : "hidden"}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-white/25 text-center sm:text-left">
            {copyright}
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white transition-colors duration-200 group"
            aria-label={data.bottom.backToTopLabel}
          >
            {data.bottom.backToTopLabel}
            <span
              className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors"
              aria-hidden="true"
            >
              <ArrowUp size={11} />
            </span>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
