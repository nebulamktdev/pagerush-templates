import type { Metadata } from "next";
import { jakarta, manrope, dmsans, poppins, inter, geist } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "VittaSmile",
  description: "Clínica odontológica — cuidado dental para toda a família",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={[
          jakarta.variable,
          manrope.variable,
          dmsans.variable,
          poppins.variable,
          inter.variable,
          geist.variable,
          "font-sans antialiased",
        ].join(" ")}
      >
        {children}
      </body>
    </html>
  );
}
