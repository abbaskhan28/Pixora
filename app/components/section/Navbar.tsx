"use client";

import Link from "next/link";
import { useState } from "react";
import type { ChangeEvent } from "react";
import { Globe, ChevronDown, Sparkles } from "lucide-react";
import { SiNextdotjs } from "react-icons/si";

interface NavigationItem {
  label: string;
  href: string;
}

const navigationItems: NavigationItem[] = [
  { label: "Enterprise", href: "/enterprises" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "Community", href: "/community" },
];

const languages: string[] = [
  "English",
  "Urdu",
  "Arabic",
  "Spanish",
  "French",
  "German",
  "Chinese",
  "Japanese",
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [languageOpen, setLanguageOpen] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>("EN");

  const handleLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setLanguage(event.target.value);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full">
      <div className="w-full">
        <div className="relative flex h-[76px] w-full items-center justify-between border-b border-white/10 bg-black/85 px-5 shadow-lg backdrop-blur-2xl sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 text-white shadow-lg shadow-violet-500/25">
              <Sparkles size={23} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-white">
              Pixora
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[14px] font-medium text-gray-300 transition-all duration-300 ease-in-out hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLanguageOpen(!languageOpen)}
                className="flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
              >
                <Globe size={17} />
                {language}
                <ChevronDown size={14} />
              </button>

              {languageOpen && (
                <div className="absolute right-0 top-10 w-36 rounded-xl border border-white/10 bg-black p-2 shadow-xl">
                  {languages.map((lang) => (
                    <button
                      type="button"
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setLanguageOpen(false);
                      }}
                      className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/login"
              className="text-sm font-semibold text-gray-300 transition-colors duration-500 ease-in-out hover:text-white"
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-green-500/20"
            >
              Sign Up
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? (
              <span className="text-xl">✕</span>
            ) : (
              <span className="text-xl">☰</span>
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-black/95 p-5 shadow-xl backdrop-blur-2xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-violet-400"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="my-4 border-t border-white/10" />

            <div className="flex items-center justify-between px-4 py-2 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <Globe size={17} />
                Language
              </span>

              <select
                value={language}
                onChange={handleLanguageChange}
                className="rounded-lg border border-white/10 bg-gray-900 p-2 text-white outline-none"
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 px-4 py-3 text-gray-300">
              <SiNextdotjs size={19} />
              <span className="text-sm font-semibold">Next.js</span>
            </div>

            <div className="mt-3 flex gap-3">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl border border-white/15 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl bg-violet-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
