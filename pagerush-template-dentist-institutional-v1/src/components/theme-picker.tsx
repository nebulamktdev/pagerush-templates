"use client";

import { useState } from "react";
import { Palette, X, Check } from "lucide-react";

/* ── Paletas ── */
const palettes = [
  {
    id: "blue",
    name: "Azul Institucional",
    primary: "#1A6FDB",
    primaryHover: "#155FBE",
    accent: "#10B9C4",
    surface: "#EFF6FF",
    text: "#0A1628",
    muted: "#5E7490",
  },
  {
    id: "green",
    name: "Verde Saúde",
    primary: "#059669",
    primaryHover: "#047857",
    accent: "#34D399",
    surface: "#ECFDF5",
    text: "#052E16",
    muted: "#4B7A63",
  },
  {
    id: "purple",
    name: "Roxo Clínico",
    primary: "#7C3AED",
    primaryHover: "#6D28D9",
    accent: "#A78BFA",
    surface: "#F5F3FF",
    text: "#1E0A3C",
    muted: "#6B5F8A",
  },
  {
    id: "coral",
    name: "Coral Moderno",
    primary: "#E85D26",
    primaryHover: "#D04E1A",
    accent: "#FBBF24",
    surface: "#FFF7ED",
    text: "#1C0A00",
    muted: "#8A5A3A",
  },
];

/* ── Fontes ── */
const fonts = [
  { id: "jakarta", name: "Plus Jakarta Sans", variable: "--font-jakarta", sample: "Aa" },
  { id: "manrope", name: "Manrope",           variable: "--font-manrope", sample: "Aa" },
  { id: "dmsans",  name: "DM Sans",           variable: "--font-dmsans",  sample: "Aa" },
  { id: "poppins", name: "Poppins",           variable: "--font-poppins", sample: "Aa" },
  { id: "inter",   name: "Inter",             variable: "--font-inter",   sample: "Aa" },
  { id: "geist",   name: "Geist",             variable: "--font-geist",   sample: "Aa" },
];

function applyPalette(palette: (typeof palettes)[0]) {
  const root = document.documentElement;
  root.style.setProperty("--brand-primary",       palette.primary);
  root.style.setProperty("--brand-primary-hover", palette.primaryHover);
  root.style.setProperty("--brand-accent",        palette.accent);
  root.style.setProperty("--brand-surface",       palette.surface);
  root.style.setProperty("--brand-text",          palette.text);
  root.style.setProperty("--brand-muted",         palette.muted);
}

function applyFont(variable: string) {
  const root = document.documentElement;
  // Lê o valor real da CSS var (ex: "'Plus Jakarta Sans', sans-serif")
  const fontValue = window.getComputedStyle(root).getPropertyValue(variable).trim();
  if (fontValue) {
    root.style.setProperty("--font-active", fontValue);
  }
}

export function ThemePicker() {
  const [open, setOpen]               = useState(false);
  const [activePalette, setActivePalette] = useState("blue");
  const [activeFont, setActiveFont]   = useState("jakarta");

  function handlePalette(palette: (typeof palettes)[0]) {
    setActivePalette(palette.id);
    applyPalette(palette);
  }

  function handleFont(font: (typeof fonts)[0]) {
    setActiveFont(font.id);
    applyFont(font.variable);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Painel */}
      {open && (
        <div className="w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <span className="text-sm font-semibold text-slate-800">Tema Visual</span>
            <button
              onClick={() => setOpen(false)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          </div>

          {/* Paletas */}
          <div className="px-4 py-3">
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Paleta de cores
            </p>
            <div className="flex flex-col gap-2">
              {palettes.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handlePalette(p)}
                  className="flex items-center justify-between rounded-xl border px-3 py-2.5 transition-colors hover:bg-slate-50"
                  style={{
                    borderColor: activePalette === p.id ? p.primary : "#E2E8F0",
                    backgroundColor: activePalette === p.id ? `${p.surface}` : undefined,
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    {/* Swatches */}
                    <div className="flex gap-1">
                      <span className="h-4 w-4 rounded-full border border-white/50 shadow-sm" style={{ backgroundColor: p.primary }} />
                      <span className="h-4 w-4 rounded-full border border-white/50 shadow-sm" style={{ backgroundColor: p.accent }} />
                      <span className="h-4 w-4 rounded-full border border-slate-200 shadow-sm" style={{ backgroundColor: p.surface }} />
                    </div>
                    <span className="text-xs font-medium text-slate-700">{p.name}</span>
                  </div>
                  {activePalette === p.id && (
                    <Check size={14} style={{ color: p.primary }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-4 border-t border-slate-100" />

          {/* Fontes */}
          <div className="px-4 py-3">
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Tipografia
            </p>
            <div className="flex flex-col gap-1.5">
              {fonts.map((f) => (
                <button
                  key={f.id}
                  onClick={() => handleFont(f)}
                  className="flex items-center justify-between rounded-xl border border-transparent px-3 py-2 transition-colors hover:bg-slate-50"
                  style={{
                    borderColor: activeFont === f.id ? "var(--brand-primary)" : "transparent",
                    backgroundColor: activeFont === f.id ? "var(--brand-surface)" : undefined,
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-7 text-center text-base font-bold text-slate-700"
                      style={{ fontFamily: `var(${f.variable})` }}
                    >
                      {f.sample}
                    </span>
                    <span
                      className="text-xs text-slate-600"
                      style={{ fontFamily: `var(${f.variable})` }}
                    >
                      {f.name}
                    </span>
                  </div>
                  {activeFont === f.id && (
                    <Check size={14} className="text-slate-500" style={{ color: "var(--brand-primary)" }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Botão toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-transform hover:scale-105 active:scale-95"
        style={{ backgroundColor: "var(--brand-primary)" }}
        title="Personalizar tema"
      >
        <Palette size={20} color="white" />
      </button>
    </div>
  );
}
