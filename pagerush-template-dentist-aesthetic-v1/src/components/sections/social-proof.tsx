"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// ── Types ─────────────────────────────────────────────────────────────────────
interface GalleryItem {
  src: string;
  alt: string;
}

interface Testimonial {
  name: string;
  role: string;
  rating: number;
  text: string;
}

interface SocialProofData {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  cta: {
    label: string;
    whatsappMessage: string;
  };
}

interface ContactData {
  whatsapp: string;
  message: string;
}

export interface SocialProofProps {
  data: SocialProofData;
  contact: ContactData;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function SocialProof({ data, contact }: SocialProofProps) {
  const [current, setCurrent] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const headerRef       = useRef<HTMLDivElement>(null);
  const carouselWrapRef = useRef<HTMLDivElement>(null);
  const ctaRef          = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const ctaInView    = useInView(ctaRef,    { once: true, margin: "-60px" });

  const testimonials = data.testimonials;
  const total        = data.gallery.length; // all 6 photos
  const whatsappLink = buildWhatsAppLink(contact.whatsapp, data.cta.whatsappMessage);

  // Measure container width for peek carousel
  useEffect(() => {
    const el = carouselWrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setContainerWidth(el.offsetWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Card is 78% wide on mobile, capped at 560px on desktop; gap = 20px
  const GAP        = 20;
  const cardWidth  = Math.min(containerWidth * 0.78, 560);
  const peekLeft   = (containerWidth - cardWidth) / 2;
  const trackX     = containerWidth > 0 ? peekLeft - current * (cardWidth + GAP) : 0;

  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);

  return (
    <section
      id={data.id}
      className="relative bg-[#080C11] text-white overflow-hidden py-16 lg:py-24"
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

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-[0.06] pointer-events-none"
        style={{ backgroundColor: "var(--accent, #3B82F6)" }}
      />

      <div className="flex flex-col gap-14 lg:gap-18">

        {/* ── Header — centered ────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={headerRef}
            variants={staggerChildren}
            initial="hidden"
            animate={headerInView ? "visible" : "hidden"}
            className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto"
          >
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
              className="text-base md:text-lg text-white/55 leading-relaxed"
            >
              {data.subtitle}
            </motion.p>
          </motion.div>
        </div>

        {/* ── Testimonial peek-carousel ─────────────────────────────────────── */}
        <div className="flex flex-col gap-8">

          {/* Track wrapper — overflow hidden here to clip peek edges */}
          <div ref={carouselWrapRef} className="w-full overflow-hidden">
            <motion.div
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: trackX }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
            >
              {data.gallery.map((img, i) => {
                const isActive = i === current;
                // cycle through testimonials across 6 cards
                const t = testimonials[i % testimonials.length];

                return (
                  <motion.div
                    key={img.src}
                    animate={{
                      opacity: isActive ? 1 : 0.45,
                      scale: isActive ? 1 : 0.94,
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setCurrent(i)}
                    style={{
                      width: cardWidth > 0 ? cardWidth : "78%",
                      flexShrink: 0,
                      cursor: isActive ? "default" : "pointer",
                    }}
                    className="relative rounded-3xl overflow-hidden"
                  >
                    {/* Photo background */}
                    <div className="relative w-full aspect-[4/5] sm:aspect-[3/4]">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 80vw, 560px"
                      />

                      {/* Gradient overlay — stronger at bottom for legibility */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(6,8,15,0.97) 0%, rgba(6,8,15,0.65) 40%, rgba(6,8,15,0.10) 70%, transparent 100%)",
                        }}
                      />

                      {/* Text block — bottom of card */}
                      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col gap-3">
                        {/* Stars */}
                        <div className="flex items-center gap-1">
                          {Array.from({ length: t.rating }).map((_, si) => (
                            <Star
                              key={si}
                              size={14}
                              fill="currentColor"
                              className="text-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>

                        {/* Quote */}
                        <p className="text-base sm:text-lg font-medium text-white leading-snug">
                          &ldquo;{t.text}&rdquo;
                        </p>

                        {/* Identity */}
                        <div className="flex items-center gap-3 pt-1">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                            style={{
                              backgroundColor: "var(--accent, #3B82F6)",
                              color: "#fff",
                            }}
                            aria-hidden="true"
                          >
                            {t.name.charAt(0)}
                          </div>
                          <div className="flex flex-col leading-tight">
                            <span className="text-sm font-semibold text-white">
                              {t.name}
                            </span>
                            <span className="text-xs text-white/50">{t.role}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Controls — arrows + dots */}
          <div className="flex items-center justify-center gap-6">
            {/* Prev */}
            <button
              onClick={prev}
              aria-label="Depoimento anterior"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {data.gallery.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Depoimento ${i + 1}`}
                  style={{
                    height: "6px",
                    width: i === current ? "24px" : "6px",
                    borderRadius: "9999px",
                    backgroundColor:
                      i === current
                        ? "var(--accent, #3B82F6)"
                        : "rgba(255,255,255,0.25)",
                    transition: "all 0.3s ease",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={next}
              aria-label="Próximo depoimento"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ctaRef}
            variants={fadeUp}
            initial="hidden"
            animate={ctaInView ? "visible" : "hidden"}
            className="flex justify-center"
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
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  {data.cta.label}
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
