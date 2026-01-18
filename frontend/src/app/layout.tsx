import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";
import DarkModeToggle from "./components/DarkModeToggle";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ravi Gangwar - Portfolio",
  description: "Frontend Developer | React.js Specialist | UI/UX Designer",
  keywords: ["Ravi Gangwar", "Frontend Developer", "React.js", "Next.js", "Web Development"],
  authors: [{ name: "Ravi Gangwar" }],
  creator: "Ravi Gangwar",
  openGraph: {
    title: "Ravi Gangwar - Portfolio",
    description: "Frontend Developer | React.js Specialist | UI/UX Designer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
      </head>
      <body className={`${inter.className} bg-[#FAFAFA] dark:bg-[#0A0A0A] text-[#262626] dark:text-[#F5F5F5] transition-colors duration-300`}>
        <ThemeProvider>
          <DarkModeToggle />
          {children}
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
