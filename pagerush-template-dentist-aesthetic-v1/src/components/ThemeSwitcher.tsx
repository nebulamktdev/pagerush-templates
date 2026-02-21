"use client";

import { useState, useEffect } from "react";
import { Palette, Type } from "lucide-react";
import {
  accentColors,
  getStoredTheme,
  setTheme,
  ACCENT_LABELS,
  ACCENT_DOT_COLORS,
  type AccentColor,
} from "@/lib/theme";
import {
  fontKeys,
  getStoredFont,
  setFont,
  FONT_LABELS,
  FONT_SUBLABELS,
  FONT_CSS_VARS,
  type FontKey,
} from "@/lib/fonts";

type Panel = "color" | "font" | null;

export function ThemeSwitcher() {
  const [panel, setPanel] = useState<Panel>(null);
  const [currentColor, setCurrentColor] = useState<AccentColor>("blue");
  const [currentFont, setCurrentFont]   = useState<FontKey>("modern");

  useEffect(() => {
    setCurrentColor(getStoredTheme());
    setCurrentFont(getStoredFont());
  }, []);

  function handleColorSelect(accent: AccentColor) {
    setTheme(accent);
    setCurrentColor(accent);
    setPanel(null);
  }

  function handleFontSelect(font: FontKey) {
    setFont(font);
    setCurrentFont(font);
    setPanel(null);
  }

  function togglePanel(target: Panel) {
    setPanel((p) => (p === target ? null : target));
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">

      {/* ── Color panel ─────────────────────────────────────────────── */}
      {panel === "color" && (
        <div className="bg-[#161B22] border border-white/10 rounded-2xl p-2 flex flex-col gap-0.5 shadow-2xl min-w-[148px]">
          {accentColors.map((color) => (
            <button
              key={color}
              onClick={() => handleColorSelect(color)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors text-sm text-white/80 hover:text-white w-full"
              aria-label={`Aplicar cor ${ACCENT_LABELS[color]}`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full flex-shrink-0"
                style={{
                  backgroundColor: ACCENT_DOT_COLORS[color],
                  outline:
                    currentColor === color
                      ? `2px solid ${ACCENT_DOT_COLORS[color]}`
                      : "none",
                  outlineOffset: "2px",
                }}
              />
              <span className="flex-1 text-left">{ACCENT_LABELS[color]}</span>
              {currentColor === color && (
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 flex-shrink-0" />
              )}
            </button>
          ))}
          <div className="border-t border-white/5 mt-1 pt-1 px-3 pb-1">
            <span className="text-[10px] text-white/30 font-medium tracking-wide uppercase">
              Cor de acento
            </span>
          </div>
        </div>
      )}

      {/* ── Font panel ──────────────────────────────────────────────── */}
      {panel === "font" && (
        <div className="bg-[#161B22] border border-white/10 rounded-2xl p-2 flex flex-col gap-0.5 shadow-2xl min-w-[160px]">
          {fontKeys.map((key) => (
            <button
              key={key}
              onClick={() => handleFontSelect(key)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors w-full text-left"
              aria-label={`Aplicar fonte ${FONT_LABELS[key]}`}
            >
              {/* Active dot */}
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-opacity"
                style={{
                  backgroundColor: "var(--accent, #3B82F6)",
                  opacity: currentFont === key ? 1 : 0,
                }}
              />

              {/* Font name in its own typeface */}
              <div className="flex flex-col leading-tight min-w-0">
                <span
                  className="text-sm font-semibold text-white/90"
                  style={{ fontFamily: `var(${FONT_CSS_VARS[key]})` }}
                >
                  {FONT_LABELS[key]}
                </span>
                <span className="text-[10px] text-white/35">
                  {FONT_SUBLABELS[key]}
                </span>
              </div>
            </button>
          ))}
          <div className="border-t border-white/5 mt-1 pt-1 px-3 pb-1">
            <span className="text-[10px] text-white/30 font-medium tracking-wide uppercase">
              Fonte
            </span>
          </div>
        </div>
      )}

      {/* ── Toggle buttons row ───────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        {/* Font toggle */}
        <button
          onClick={() => togglePanel("font")}
          className="w-11 h-11 rounded-full bg-[#161B22] border border-white/10 flex items-center justify-center shadow-xl hover:bg-white/5 transition-colors"
          aria-label="Selecionar fonte"
          style={{
            color:
              panel === "font" ? "var(--accent, #3B82F6)" : "rgba(255,255,255,0.5)",
            borderColor:
              panel === "font" ? "var(--accent, #3B82F6)" : undefined,
          }}
        >
          <Type size={17} />
        </button>

        {/* Color toggle */}
        <button
          onClick={() => togglePanel("color")}
          className="w-11 h-11 rounded-full bg-[#161B22] border border-white/10 flex items-center justify-center shadow-xl hover:bg-white/5 transition-colors"
          aria-label="Selecionar tema de cor"
          style={{
            color:
              panel === "color" ? "var(--accent, #3B82F6)" : "var(--accent, #3B82F6)",
            borderColor:
              panel === "color" ? "var(--accent, #3B82F6)" : undefined,
          }}
        >
          <Palette size={18} />
        </button>
      </div>
    </div>
  );
}
