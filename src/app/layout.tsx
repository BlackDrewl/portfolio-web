import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SiteSidebar } from "@/components/SiteSidebar";
import { TimeOfDay } from "@/components/TimeOfDay";
import { applySidebarState } from "@/lib/sidebar";
import { applyTimeOfDay } from "@/lib/time-of-day";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dahunsi Oluwadabira — Full-Stack Developer",
    template: "%s · Dahunsi Oluwadabira",
  },
  description:
    "Full-stack developer in Lagos building reliable web products with React, Next.js, TypeScript, Node.js and Java.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-time="day"
      // The inline script changes data-time before React hydrates; let the DOM win.
      suppressHydrationWarning
      className={`${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(${applyTimeOfDay.toString()})();(${applySidebarState.toString()})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col md:flex-row">
        {/* useSearchParams needs a Suspense boundary so the rest of the page stays prerendered */}
        <Suspense fallback={null}>
          <TimeOfDay />
        </Suspense>
        <SiteSidebar />
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}
