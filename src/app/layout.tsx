import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import ThemeProvider from "@/components/providers/ThemeProvider";
import DeskShell from "@/components/desk/DeskShell";
import SkipToContent from "@/components/layout/SkipToContent";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  // Only code blocks and the terminal use it.
  preload: false,
});

/** Runs before the first paint, so a visitor who left the lamp off never sees a flash of night. */
const LAMP = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch{}`;

export const metadata: Metadata = {
  title: "Zeen Zheng — Portfolio",
  description:
    "Zeen Zheng studies computer science at the University of Washington. Have a look around the desk.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Zeen Zheng — Portfolio",
    description:
      "CS at the University of Washington. Have a look around the desk.",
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
      className={`${jetbrainsMono.variable} dark h-full`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LAMP }} />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <ThemeProvider>
          <SkipToContent />
          <DeskShell>{children}</DeskShell>
        </ThemeProvider>
        {/* Visit counts, without cookies. The script exists only on Vercel. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
