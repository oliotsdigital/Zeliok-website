"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon, VerifiedBadge, ZeliokLogo, ZeliokMark } from "./icons";
import { useModals } from "@/context/ModalContext";
import { useTheme, ThemePreference } from "@/context/ThemeContext";

export function Navbar() {
  const pathname = usePathname();
  const { isConsultationOpen, openConsultation, openSolutionFinder, openStory, showToast } = useModals();
  const { preference, theme, systemTheme, setThemePreference } = useTheme();

  const handleThemeChange = (next: ThemePreference) => {
    setThemePreference(next);
    if (next === "system") {
      showToast(`Theme set to System (${systemTheme === "dark" ? "Dark" : "Light"})`);
    } else {
      showToast(next === "dark" ? "Switched to Dark Mode" : "Switched to Light Mode");
    }
  };

  const preferenceIcon =
    preference === "system" ? "monitor" : preference === "dark" ? "moon" : "sun";

  const navItems = [
    { href: "/", label: "Overview", icon: "home", match: (p: string) => p === "/" },
    {
      href: "/services",
      label: "Services",
      icon: "grid",
      match: (p: string) => p.startsWith("/services"),
    },
    {
      href: "/solutions",
      label: "Solutions",
      icon: "zap",
      match: (p: string) => p.startsWith("/solutions") || p.startsWith("/automation"),
    },
    {
      href: "/products",
      label: "Zelioverse",
      icon: "reels",
      match: (p: string) => p.startsWith("/products"),
    },
    {
      href: "/agents",
      label: "AI Agents",
      icon: "bot",
      match: (p: string) => p.startsWith("/agents") || p.startsWith("/software"),
    },
    {
      href: "/insights",
      label: "Insights",
      icon: "book",
      match: (p: string) => p.startsWith("/insights"),
    },
    {
      href: "/about",
      label: "About",
      icon: "info",
      match: (p: string) => p.startsWith("/about"),
    },
  ];

  return (
    <>
      {/* ==================== MOBILE TOP HEADER ==================== */}
      <header
        className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-13 border-b ig-border backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg-primary) 88%, transparent)",
        }}
      >
        <Link href="/" className="flex items-center gap-1.5" aria-label="ZELIOK Home">
          <ZeliokLogo className="h-6 w-auto" />
          <VerifiedBadge className="w-4 h-4 text-[#0095F6]" />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSolutionFinder}
            aria-label="Open AI Solution Architect"
            className="p-2 rounded-full ig-surface text-xs"
          >
            <Icon name="search" className="w-4 h-4" />
          </button>
          <label className="sr-only" htmlFor="mobile-theme-select">
            Appearance
          </label>
          <select
            id="mobile-theme-select"
            value={preference}
            onChange={(e) => handleThemeChange(e.target.value as ThemePreference)}
            aria-label="Theme appearance"
            className="px-2 py-1.5 rounded-lg ig-surface border ig-border text-[11px] font-medium focus:outline-none focus:border-[#0095F6]"
          >
            <option value="system">Auto</option>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
          <button
            type="button"
            onClick={() => openConsultation("General AI Advisory")}
            aria-label="Book Consultation"
            className="p-2 rounded-lg relative"
          >
            <Icon name="message" className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF3040]" />
          </button>
        </div>
      </header>

      {/* ==================== LEFT VERTICAL SIDEBAR (DESKTOP - COLLAPSED, EXPANDS ON HOVER) ==================== */}
      <aside className="group/sidebar hidden md:flex fixed left-0 top-0 bottom-0 w-[76px] hover:w-[235px] has-[select:focus]:w-[235px] border-r ig-border flex-col justify-between py-6 px-3 z-40 ig-primary transition-[width,box-shadow] duration-200 ease-out hover:shadow-2xl has-[select:focus]:shadow-2xl overflow-hidden">
        <div className="overflow-y-auto overflow-x-hidden no-scrollbar">
          {/* Brand Wordmark / Logo */}
          <Link
            href="/"
            className="flex items-center justify-center group-hover/sidebar:justify-start h-14 px-2 group-hover/sidebar:px-3.5 mb-4 rounded-xl hover:opacity-90 transition-all"
            aria-label="ZELIOK Home"
          >
            <div className="group-hover/sidebar:hidden w-9 h-9 rounded-xl ig-surface border ig-border flex items-center justify-center p-1.5 shrink-0">
              <ZeliokMark className="w-6 h-6" />
            </div>
            <div className="hidden group-hover/sidebar:flex flex-col whitespace-nowrap">
              <ZeliokLogo className="h-7 w-auto" />
              <span className="text-[10px] font-mono uppercase tracking-widest ig-text-muted mt-1.5">
                AI-First Transformation
              </span>
            </div>
          </Link>

          {/* Primary Navigation Links */}
          <nav aria-label="Main navigation" className="space-y-1">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  className={`w-full flex items-center justify-start gap-3.5 px-3.5 py-2.5 rounded-xl text-[15px] transition-colors group ${
                    active
                      ? "ig-surface font-semibold"
                      : "hover:bg-black/5 dark:hover:bg-white/5 ig-text-secondary hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="w-6 h-6 flex items-center justify-center shrink-0">
                    <Icon
                      name={item.icon}
                      className={`w-5 h-5 group-hover:scale-105 transition-transform ${
                        active ? "text-[#0095F6]" : ""
                      }`}
                    />
                  </span>
                  <span className="whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-150">
                    {item.label}
                  </span>
                </Link>
              );
            })}

            {/* Direct Message / Book Call */}
            <button
              type="button"
              title="Book Call"
              onClick={() => openConsultation("Strategy Call Inquiry")}
              className="w-full flex items-center justify-start gap-3.5 px-3.5 py-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-[15px] ig-text-secondary hover:text-[var(--text-primary)] transition-colors group cursor-pointer"
            >
              <span className="relative w-6 h-6 flex items-center justify-center shrink-0">
                <Icon
                  name="message"
                  className="w-5 h-5 group-hover:scale-105 transition-transform"
                />
                <span className="absolute -top-1 -right-1.5 bg-[#FF3040] text-white text-[10px] font-bold px-1.5 rounded-full leading-tight">
                  2
                </span>
              </span>
              <span className="whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-150">
                Book Call
              </span>
            </button>

            {/* Story Highlights Trigger */}
            <button
              type="button"
              title="Highlights"
              onClick={() => openStory(0)}
              className="w-full flex items-center justify-start gap-3.5 px-3.5 py-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-[15px] ig-text-secondary hover:text-[var(--text-primary)] transition-colors group cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full story-ring-zeliok shrink-0 flex items-center justify-center p-[2px]">
                <div className="w-full h-full rounded-full ig-primary flex items-center justify-center p-0.5">
                  <ZeliokMark className="w-3.5 h-3.5" />
                </div>
              </div>
              <span className="whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-150">
                Highlights
              </span>
            </button>
          </nav>
        </div>

        {/* Bottom Controls: Theme Dropdown, AI Solution Architect, Contact */}
        <div className="space-y-2 pt-4 border-t ig-border">
          <div className="w-full flex items-center gap-3.5 px-3.5 py-2 rounded-xl ig-surface">
            <span className="w-6 h-6 flex items-center justify-center shrink-0">
              <Icon name={preferenceIcon} className="w-4 h-4" />
            </span>
            <div className="flex-1 min-w-0 opacity-0 group-hover/sidebar:opacity-100 group-has-[select:focus]/sidebar:opacity-100 transition-opacity duration-150">
              <label htmlFor="desktop-theme-select" className="block text-[10px] ig-text-muted leading-none mb-1">
                Theme ({theme === "dark" ? "Dark" : "Light"})
              </label>
              <select
                id="desktop-theme-select"
                value={preference}
                onChange={(e) => {
                  handleThemeChange(e.target.value as ThemePreference);
                  e.currentTarget.blur();
                }}
                aria-label="Theme appearance"
                className="w-full bg-transparent text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="system" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  System ({systemTheme === "dark" ? "Dark" : "Light"})
                </option>
                <option value="dark" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  Dark
                </option>
                <option value="light" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  Light
                </option>
              </select>
            </div>
          </div>

          <button
            type="button"
            title="AI Solution Architect"
            onClick={openSolutionFinder}
            className="w-full flex items-center justify-start gap-3.5 px-3.5 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-xs ig-text-secondary hover:text-[var(--text-primary)] cursor-pointer"
          >
            <span className="w-6 h-6 flex items-center justify-center shrink-0">
              <Icon name="search" className="w-4 h-4 text-[#0095F6]" />
            </span>
            <span className="font-medium whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-150">
              AI Solution Architect
            </span>
          </button>

          <Link
            href="/contact"
            title="zeliok.ai/contact"
            className="w-full flex items-center justify-start gap-3.5 px-3.5 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-xs ig-text-secondary hover:text-[var(--text-primary)]"
          >
            <span className="w-6 h-6 flex items-center justify-center shrink-0">
              <Icon name="zap" className="w-4 h-4 text-[#0095F6]" />
            </span>
            <span className="font-medium whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-150">
              zeliok.ai/contact
            </span>
          </Link>
        </div>
      </aside>

      {/* ==================== FLOATING "MESSAGES" PILL (BOTTOM RIGHT) ==================== */}
      {!isConsultationOpen && (
        <button
          type="button"
          onClick={() => openConsultation("Direct Message — ZELIOK Architects")}
          className="hidden md:flex fixed bottom-5 right-6 z-40 items-center gap-3 px-4 py-2.5 rounded-full border ig-border shadow-xl hover:scale-[1.03] active:scale-95 transition-all cursor-pointer ig-elevated"
          aria-label="Open Direct Message with ZELIOK Architects"
        >
          <div className="relative">
            <Icon name="message" className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-2 bg-[#FF3040] text-white text-[9px] font-bold px-1.5 rounded-full">
              2
            </span>
          </div>
          <span className="font-semibold text-sm">Messages</span>
          <div className="flex -space-x-2 pl-1">
            <div className="relative w-6 h-6 rounded-full overflow-hidden border-2 border-[var(--bg-elevated)]">
              <Image
                src="/images/specialist.jpg"
                alt="ZELIOK Architect"
                fill
                sizes="24px"
                className="object-cover object-top"
              />
            </div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 border-2 border-[var(--bg-elevated)] flex items-center justify-center text-[9px] font-bold text-white">
              AI
            </div>
            <div className="w-6 h-6 rounded-full ig-primary border-2 border-[var(--bg-elevated)] flex items-center justify-center p-0.5">
              <ZeliokMark className="w-3.5 h-3.5" />
            </div>
          </div>
        </button>
      )}

      {/* ==================== MOBILE FLOATING PILL NAVIGATION BAR ==================== */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-3 left-3 right-3 z-40 h-14 rounded-full border ig-border backdrop-blur-xl shadow-2xl flex items-center justify-around px-3"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg-elevated) 84%, transparent)",
        }}
      >
        <Link href="/" className="p-2" aria-label="Overview">
          <Icon
            name="home"
            className={`w-6 h-6 ${pathname === "/" ? "text-[#0095F6]" : ""}`}
          />
        </Link>
        <Link href="/products" className="p-2" aria-label="Zelioverse">
          <Icon
            name="reels"
            className={`w-6 h-6 ${pathname.startsWith("/products") ? "text-[#0095F6]" : ""}`}
          />
        </Link>
        <button
          type="button"
          onClick={() => openConsultation("Direct Message — ZELIOK Architects")}
          className="p-2 relative cursor-pointer"
          aria-label="Messages"
        >
          <Icon name="send" className="w-6 h-6" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF3040]" />
        </button>
        <button
          type="button"
          onClick={openSolutionFinder}
          className="p-2 cursor-pointer"
          aria-label="AI Solution Architect"
        >
          <Icon name="search" className="w-6 h-6" />
        </button>
        <Link
          href="/services"
          className={`p-1 rounded-full ${
            pathname.startsWith("/services") ? "ig-surface" : ""
          }`}
          aria-label="Services Directory"
        >
          <div className="w-7 h-7 rounded-full story-ring-zeliok p-[2px]">
            <div className="w-full h-full rounded-full ig-primary flex items-center justify-center p-0.5">
              <ZeliokMark className="w-4 h-4" />
            </div>
          </div>
        </Link>
      </nav>
    </>
  );
}
