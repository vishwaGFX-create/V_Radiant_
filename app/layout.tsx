import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.radiant.digital"),
  title: "Radiant Digital — Real-time Intelligence at Enterprise Scale",
  description:
    "Transformation is the journey. Digital enablement is the map. AI is the force multiplier. Radiant Digital delivers mission-grade digital, data, and AI for Federal, State & Local, Commercial, and Education leaders.",
  applicationName: "Radiant Digital",
  authors: [{ name: "Radiant Digital" }],
  keywords: [
    "digital transformation",
    "data science",
    "artificial intelligence",
    "cloud transformation",
    "federal",
    "enterprise",
  ],
  openGraph: {
    title: "Radiant Digital — Real-time Intelligence at Enterprise Scale",
    description:
      "Mission-grade digital, data, and AI. Transformation is the journey. AI is the force multiplier.",
    type: "website",
    siteName: "Radiant Digital",
  },
};

export const viewport: Viewport = {
  themeColor: "#060812",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
