import type { Metadata } from "next";
import { Barlow_Condensed, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
});

const barlow = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Şaşmaz Oto | Oto Tamir, Oto Elektrik ve Motor Tamiri — Ankara Sincan",
  description:
    "Şaşmaz Oto — yazıyla çözülmeyen arıza ustası. Ankara Sincan bölgesinde gece gündüz oto tamir, oto elektrik, şarj-marş dinamosu, şanzıman ve ön takım tamiri. Telefonla usta ve ekip yola çıkar. 0536 428 06 18",
  openGraph: {
    title: "Şaşmaz Oto | Oto Tamir, Oto Elektrik ve Motor Tamiri — Ankara Sincan",
    description:
      "Ankara Sincan bölgesinde gece gündüz açığız. Telefon veya WhatsApp ile usta ve ekip yola çıkar.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${outfit.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
