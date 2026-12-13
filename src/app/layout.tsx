import type { Metadata, Viewport } from "next";
import "../styles/globals.css";
import { AppFrame } from "@/components/common/AppFrame";

export const metadata: Metadata = {
  title: {
    default: "TikTok Clone — educational UI study",
    template: "%s · TikTok Clone",
  },
  description:
    "An educational, non-affiliated frontend study of a short-video web app. Built with Next.js, Tailwind, Framer Motion and Lenis.",
  applicationName: "TikTok Clone",
  authors: [{ name: "Christpor" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <AppFrame>{children}</AppFrame>
      </body>
    </html>
  );
}
