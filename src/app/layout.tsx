import type { Metadata } from "next";
import { Space_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rithika-rajamani.dev"),
  title: "Rithika Rajamani | React & Flutter Developer",
  description:
    "Portfolio of Rithika Rajamani, a React and Flutter Developer building scalable web and mobile applications.",
  openGraph: {
    title: "Rithika Rajamani | Portfolio",
    description:
      "Building scalable web & mobile apps with clean architecture.",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rithika Rajamani | Portfolio",
    description:
      "Building scalable web & mobile apps with clean architecture.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
