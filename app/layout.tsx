import type { Metadata, Viewport } from "next";
import { Cinzel, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Undangan Selamatan Khitanan Bara",
    template: "%s | Undangan Selamatan Khitanan Bara",
  },
  description:
    "Undangan selamatan khitanan Bara Agustry Nugroho bernuansa Jawa untuk Keluarga Besar Bidang PAUD, PNF, PTK.",
  applicationName: "Undangan Selamatan Khitanan Bara",
  authors: [{ name: "Keluarga Bapak Harun" }],
  creator: "Keluarga Bapak Harun",
  publisher: "Keluarga Bapak Harun",
  keywords: [
    "Undangan Khitanan",
    "Selamatan Khitanan",
    "Bara Agustry Nugroho",
    "Undangan Digital",
    "Undangan Jawa",
    "Keluarga Bapak Harun",
  ],
  openGraph: {
    title: "Undangan Selamatan Khitanan Bara",
    description:
      "Dengan hormat kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara selamatan khitanan Bara Agustry Nugroho.",
    type: "website",
    locale: "id_ID",
    siteName: "Undangan Selamatan Khitanan Bara",
  },
  twitter: {
    card: "summary_large_image",
    title: "Undangan Selamatan Khitanan Bara",
    description:
      "Undangan selamatan khitanan Bara Agustry Nugroho bernuansa Jawa.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#130905",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${jakarta.variable} ${playfair.variable} ${cinzel.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}