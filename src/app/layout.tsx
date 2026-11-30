import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Dancing_Script,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ThemeRegistry } from "../components/ThemeRegistry";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const dancingScript = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Happy 17th Birthday, Lipika Chauhan (Lakshi) 🎀",
  description:
    "A dreamy light-pink Material UI 17th birthday celebration crafted with love for Lipika Chauhan — our sweetest Lakshi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${dancingScript.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FFF7FA] text-[#4A153B] font-sans selection:bg-[#FFD1E3] selection:text-[#8E1D56] overflow-x-hidden">
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
