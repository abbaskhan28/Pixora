import type { Metadata } from "next";

import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/section/Navbar";

export const metadata: Metadata = {
  title: "Pixora — Give your ideas room to glow",
  description: "A calmer canvas for your boldest ideas. Create with Pixora.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#050505] text-white">
        <Navbar />
        <a
          href="#page-content"
          className="sr-only fixed left-4 top-4 z-[60] rounded-full bg-white px-4 py-2 text-sm font-semibold text-black focus:not-sr-only focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          Skip to content
        </a>
        <div id="page-content" className="flex-1 pt-[76px]">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
