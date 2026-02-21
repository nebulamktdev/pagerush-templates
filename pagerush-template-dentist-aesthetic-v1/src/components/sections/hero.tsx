"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Menu,
  ShieldCheck,
  Sparkles,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// ── Icon map ─────────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Sparkles,
  Clock,
};

// ── Chip positions: absolute within section, right side, desktop only ─────────
const CHIP_POSITIONS: Array<{ top: string; right: string }> = [
  { top: "28%", right: "7%" },
  { top: "70%", right: "7%" },
  { top: "50%", right: "35%" },
];

// ── Types ─────────────────────────────────────────────────────────────────────
interface NavLink {
  label: string;
  href: string;
}

interface Stat {
  value: string;
  label: string;
}

interface Chip {
  icon: string;
  text: string;
}

interface HeroData {
  eyebrow: string;
  title: string;
  subtitle: string;
  microcopy?: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
  stats: Stat[];
  chips: Chip[];
}

interface NavData {
  links: NavLink[];
  ctaLabel: string;
}

interface BrandData {
  name: string;
  logoText: string;
  logoSub: string;
}

interface ContactData {
  whatsapp: string;
  message: string;
}

export interface HeroProps {
  brand: BrandData;
  nav: NavData;
  hero: HeroData;
  contact: ContactData;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function Hero({ brand, nav, hero, contact }: HeroProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappLink = buildWhatsAppLink(contact.whatsapp, contact.message);

  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col text-white">

      {/* ── Background image — full cover ───────────────────────────────── */}
      <Image
        src={hero.image}
        alt={`${brand.name} — clínica odontológica`}
        fill
        className="object-cover object-center object-top lg:object-center"
        priority
      />

      {/* ── Overlay: dark left → transparent right (desktop) ────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(13,17,23,0.88) 0%, rgba(13,17,23,0.65) 45%, rgba(13,17,23,0.28) 75%, rgba(13,17,23,0.05) 100%)",
        }}
      />
      {/* ── Overlay: bottom fade ────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(13,17,23,0.55) 0%, transparent 30%)",
        }}
      />
      {/* ── Mobile extra darkening ──────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none lg:hidden bg-[#0D1117]/20"
      />

      {/* ── Header ────────────────────────────────────────────────────────── */}
      <header className="relative z-30 border-b border-white/5 backdrop-blur-sm bg-[#0D1117]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

          {/* Logo */}
          <a href="#" className="flex items-baseline gap-0.5 select-none">
            <span className="text-xl font-bold tracking-tight text-white">
              {brand.logoText}
            </span>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ color: "var(--accent, #3B82F6)" }}
            >
              {brand.logoSub}
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/65 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button
              asChild
              size="sm"
              className="font-semibold text-sm rounded-full px-5 border-0 shadow-none"
              style={{
                backgroundColor: "var(--accent, #3B82F6)",
                color: "var(--accent-foreground, #fff)",
              }}
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                {nav.ctaLabel}
              </a>
            </Button>
          </div>

          {/* Mobile burger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="lg:hidden text-white p-2 -mr-2"
                aria-label="Abrir menu"
              >
                <Menu size={22} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-[#0D1117] border-white/10 text-white w-72"
            >
              <SheetHeader className="px-2 pt-2 pb-0">
                <SheetTitle className="text-white text-left">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 mt-6 px-2">
                {nav.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-base font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg px-3 py-2.5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  asChild
                  className="mt-6 w-full font-semibold rounded-full border-0"
                  style={{
                    backgroundColor: "var(--accent, #3B82F6)",
                    color: "var(--accent-foreground, #fff)",
                  }}
                >
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                  >
                    {nav.ctaLabel}
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* ── Hero content ──────────────────────────────────────────────────── */}
      <div className="flex-1 relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="py-16 lg:py-24 w-full">

          {/* Text block — left side, max half width on desktop */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6 max-w-lg"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeUp}>
              <span
                className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border overflow-hidden"
                style={{
                  color: "#ffffff",
                  borderColor: "var(--accent, #3B82F6)",
                  backgroundColor: "var(--accent-muted, rgba(59,130,246,0.15))",
                }}
              >
                {/* Shimmer streak */}
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%)",
                  }}
                  animate={{ x: ["-120%", "120%"] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                  }}
                />
                {hero.eyebrow}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.1] tracking-tight"
            >
              {hero.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="text-base md:text-lg text-white/60 leading-relaxed"
            >
              {hero.subtitle}
            </motion.p>

            {/* Microcopy */}
            {hero.microcopy && (
              <motion.p
                variants={fadeUp}
                className="text-sm text-white/45 text-center sm:text-left"
              >
                {hero.microcopy}
              </motion.p>
            )}

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 pt-1"
            >
              <motion.div
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <Button
                  asChild
                  size="lg"
                  className="font-semibold text-base rounded-full px-8 border-0 shadow-lg w-full"
                  style={{
                    backgroundColor: "var(--accent, #3B82F6)",
                    color: "var(--accent-foreground, #fff)",
                  }}
                >
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    {hero.primaryCta}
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
                  className="font-semibold text-base rounded-full px-8 border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/40 w-full"
                >
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    {hero.secondaryCta}
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center sm:justify-start gap-8 pt-5 border-t border-white/10"
            >
              {hero.stats.map((stat, i) => (
                <React.Fragment key={stat.label}>
                  <div className="flex flex-col gap-0.5">
                    <span
                      className="text-2xl font-extrabold tabular-nums"
                      style={{ color: "var(--accent, #3B82F6)" }}
                    >
                      {stat.value}
                    </span>
                    <span className="text-xs text-white/45 font-medium">
                      {stat.label}
                    </span>
                  </div>
                  {i < hero.stats.length - 1 && (
                    <div className="w-px h-9 bg-white/10 flex-shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Floating chips — desktop, right half ──────────────────────────── */}
      {hero.chips.map((chip, i) => {
        const Icon = ICON_MAP[chip.icon];
        const pos = CHIP_POSITIONS[i];
        return (
          <motion.div
            key={chip.text}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
            transition={{
              opacity: { delay: 0.5 + i * 0.18, duration: 0.45 },
              x:       { delay: 0.5 + i * 0.18, duration: 0.45 },
              y:       { delay: 1.2 + i * 0.5, duration: 3.5 + i * 0.6, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.06, y: -5 }}
            className="hidden lg:flex absolute z-20 items-center gap-3 bg-black/45 backdrop-blur-md rounded-full px-6 py-3 text-base font-semibold text-white shadow-xl cursor-default"
            style={{
              top: pos?.top,
              right: pos?.right,
              border: `1px solid ${
                i === 0
                  ? "var(--accent, #3B82F6)"
                  : "rgba(255,255,255,0.12)"
              }`,
            }}
          >
            {Icon && (
              <Icon
                size={15}
                style={{ color: "var(--accent, #3B82F6)" }}
                aria-hidden="true"
              />
            )}
            {chip.text}
          </motion.div>
        );
      })}
    </section>
  );
}
