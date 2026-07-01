import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnimatedBg } from "@/components/effects/animated-bg";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { SupportChat } from "@/components/effects/support-chat";
import { ThemeProvider } from "@/context/theme-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nguyen Thanh Tam // IT Services & Fullstack Development",
  description: "Senior IT Architect and Fullstack Engineer offering comprehensive support for IT systems, networks, cybersecurity, and codebases.",
  keywords: ["Nguyen Thanh Tam", "IT Service", "Fullstack Developer", "IT Support", "Cloud Infrastructure", "System Admin", "Cybersecurity", "React", "Next.js"],
  authors: [{ name: "Nguyen Thanh Tam" }],
  openGraph: {
    title: "Nguyen Thanh Tam // IT Services & Fullstack Development",
    description: "Premium tech support and customized digital creations engineered with zero compromise.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col relative text-foreground bg-background overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
        <ThemeProvider>
          <AnimatedBg />
          <CustomCursor />
          <SupportChat />
          <div className="relative z-10 flex-1 flex flex-col">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
