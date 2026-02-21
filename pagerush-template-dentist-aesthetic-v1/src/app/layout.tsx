import type { Metadata } from "next";
import "./globals.css";
import pageData from "@/data/page.json";
import { getAllFontClasses } from "@/lib/fonts";

const allFontClasses = getAllFontClasses();

export const metadata: Metadata = {
  title: pageData.seo.title,
  description: pageData.seo.description,
};

// Inline script: applies stored accent + font before first paint (prevents FOUC)
const themeInitScript = `(function(){
  var t={
    blue:{"--accent":"#3B82F6","--accent-hover":"#2563EB","--accent-muted":"rgba(59,130,246,0.15)","--accent-foreground":"#FFFFFF"},
    green:{"--accent":"#22C55E","--accent-hover":"#16A34A","--accent-muted":"rgba(34,197,94,0.15)","--accent-foreground":"#FFFFFF"},
    purple:{"--accent":"#A855F7","--accent-hover":"#9333EA","--accent-muted":"rgba(168,85,247,0.15)","--accent-foreground":"#FFFFFF"},
    dark:{"--accent":"#F59E0B","--accent-hover":"#D97706","--accent-muted":"rgba(245,158,11,0.15)","--accent-foreground":"#0D1117"}
  };
  var a=localStorage.getItem("aurora-accent")||"blue";
  var v=t[a]||t.blue;
  var r=document.documentElement;
  Object.keys(v).forEach(function(k){r.style.setProperty(k,v[k]);});
  var f={modern:"var(--font-inter)",premium:"var(--font-jakarta)",editorial:"var(--font-manrope)",elegant:"var(--font-dm-sans)"};
  var fk=localStorage.getItem("aurora-font")||"${pageData.theme.font ?? "modern"}";
  r.style.setProperty("--font-primary",f[fk]||f.modern);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={allFontClasses}>
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
