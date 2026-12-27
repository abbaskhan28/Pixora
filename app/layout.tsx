import type { Metadata } from "next";

import "./globals.css";
import Navbar from "./components/section/Navbar";

export const metadata: Metadata = {
  title: "Pixora — Give your ideas room to glow",
  description: "A calmer canvas for your boldest ideas. Create with Pixora.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <>
          <Navbar />
          {children}
        </>
      </body>
    </html>
  );
}
