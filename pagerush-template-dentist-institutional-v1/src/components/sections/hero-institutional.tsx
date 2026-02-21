"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Phone,
  MessageCircle,
  User,
  Building2,
  Stethoscope,
  Menu,
} from "lucide-react";
import { fadeUp, fadeIn, staggerChildren } from "@/lib/motion";

const navItems = ["Quem somos", "Serviços", "Planos", "Contato"];

const quickCards = [
  { icon: User,         label: "Para você",    title: "Paciente" },
  { icon: Building2,   label: "Para empresas", title: "Convênio" },
  { icon: Stethoscope, label: "Profissionais", title: "Dentistas" },
];

export function HeroInstitutional() {
  return (
    <>
      <section className="relative flex min-h-screen flex-col pb-24">
        {/* ── Background image ── */}
        <Image
          src="/images/hero-family.webp"
          alt="Família sorrindo — VittaSmile"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Gradiente da esquerda para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />

        {/* ── Header ── */}
        <header className="relative z-20 w-full">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

            {/* Logo */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2"
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{ backgroundColor: "var(--brand-primary)" }}
              >
                <span className="text-xs font-extrabold text-white">V</span>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white drop-shadow">
                VittaSmile
              </span>
            </motion.div>

            {/* Nav */}
            <motion.nav
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="hidden items-center gap-7 md:flex"
            >
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  {item}
                </a>
              ))}
            </motion.nav>

            {/* CTA + mobile */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-3"
            >
              <Button
                size="sm"
                className="hidden rounded-full px-5 font-semibold md:flex"
                style={{
                  backgroundColor: "var(--brand-primary)",
                  color: "#fff",
                }}
              >
                Contrate agora
              </Button>
              <button className="flex items-center justify-center p-2 text-white md:hidden">
                <Menu size={22} />
              </button>
            </motion.div>
          </div>
        </header>

        {/* ── Conteúdo — texto na coluna esquerda ── */}
        <div className="relative z-10 flex flex-1 items-center">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 px-6 py-10 md:grid-cols-2 md:py-16">

            {/* Coluna esquerda — texto */}
            <motion.div
              variants={staggerChildren}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-md lg:text-5xl">
                  VittaSmile: cuidado dental para{" "}
                  <span style={{ color: "var(--brand-accent)" }}>
                    toda a família
                  </span>
                </h1>

                <p className="max-w-sm text-base font-medium leading-relaxed text-white/80 drop-shadow">
                  O plano odontológico mais completo para você. Atendimento
                  humanizado, tecnologia de ponta e qualidade em cada sorriso.
                </p>
              </motion.div>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="gap-2 rounded-full px-6 font-semibold text-white"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                >
                  <Phone size={16} />
                  Fazer cotação
                </Button>
                <Button
                  size="lg"
                  className="gap-2 rounded-full bg-white/15 px-6 font-semibold text-white backdrop-blur-sm hover:bg-white/25"
                >
                  <MessageCircle size={16} />
                  Falar no WhatsApp
                </Button>
              </motion.div>

              {/* Dots */}
              <motion.div variants={fadeUp} className="flex items-center gap-2">
                <span
                  className="h-2 w-6 rounded-full"
                  style={{ backgroundColor: "var(--brand-accent)" }}
                />
                <span className="h-2 w-2 rounded-full bg-white/40" />
                <span className="h-2 w-2 rounded-full bg-white/40" />
              </motion.div>
            </motion.div>

            {/* Coluna direita — vazia, exibe a imagem */}
            <div />
          </div>
        </div>

        {/* ── Quick cards — barra branca na base ── */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="absolute bottom-0 left-0 right-0 z-20 px-6"
        >
          <div className="mx-auto max-w-4xl">
            <div className="flex divide-x divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-2xl">
              {quickCards.map((card) => (
                <button
                  key={card.title}
                  className="flex flex-1 flex-col items-center gap-1.5 px-6 py-5 transition-colors hover:bg-slate-50"
                >
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--brand-surface)" }}
                  >
                    <card.icon
                      size={18}
                      style={{ color: "var(--brand-primary)" }}
                    />
                  </div>
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: "var(--brand-muted)" }}
                  >
                    {card.label}
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--brand-text)" }}
                  >
                    {card.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
