"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

type CardTemplate = "profile" | "waitlist" | "business" | "portfolio";
type ViewportMode = "mobile" | "desktop";

const TEMPLATES: Record<
  CardTemplate,
  {
    name: string;
    category: string;
    headline: string;
    subline: string;
    badge: string;
  }
> = {
  profile: {
    name: "Creator & Developer Bio",
    category: "Personal Profile",
    headline: "Alex Chen",
    subline:
      "AI Systems Architect & Open Source Contributor. Building autonomous agent runtimes.",
    badge: "BIO & PORTFOLIO",
  },
  waitlist: {
    name: "SaaS Pre-Launch Waitlist",
    category: "Product Landing Page",
    headline: "NexusAI Engine",
    subline:
      "The autonomous operational Copilot for modern growth teams. Zero configuration.",
    badge: "EARLY ACCESS LAUNCH",
  },
  business: {
    name: "Digital Business Card",
    category: "Professional Identity",
    headline: "Marcus Vance",
    subline:
      "Managing Partner at Horizon Capital. Early-stage venture in deep tech & AI.",
    badge: "EXECUTIVE vCARD",
  },
  portfolio: {
    name: "Creative Portfolio Showcase",
    category: "Visual Showcase",
    headline: "Studio Mono",
    subline:
      "Bespoke digital brand experiences, typography systems, and interaction design.",
    badge: "WORK SHOWCASE",
  },
};

export default function ZelioCardPage() {
  const { openConsultation } = useModals();
  const [selectedTemplate, setSelectedTemplate] = useState<CardTemplate>("profile");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [customHandle, setCustomHandle] = useState("alexchen");
  const [emailInput, setEmailInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const currentTemplate = TEMPLATES[selectedTemplate];

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs ig-text-secondary">
        <Link href="/products" className="hover:text-[#0095F6] transition-colors">
          Zelioverse Suite
        </Link>
        <span>/</span>
        <span className="text-[#0095F6] font-semibold">ZelioCard</span>
      </nav>

      {/* Hero */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase tracking-wider block mb-1.5">
          ZELIOVERSE PLATFORM ENGINE · ONE-PAGE SITES
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
          ZelioCard — Ultra-fast, responsive one-page sites for anything.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          Whether you need a personal profile, a high-converting product waitlist, an executive digital card, or a minimal portfolio. Zero code bloat, sub-second edge loading, and responsive design.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("ZelioCard Early Beta Access")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Start Building with ZelioCard →
          </button>
          <a href="#interactive-demo" className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold">
            Explore Live Simulator
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs ig-text-secondary">
          {[
            "100% Fully Responsive",
            "Custom Apex Domains & Free SSL",
            "Built-in Forms & Stripe Checkout",
            "<25KB Total Footprint",
          ].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <Icon name="check" className="w-4 h-4 text-[#0095F6]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Simulator */}
      <section id="interactive-demo" className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b ig-border">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
              INTERACTIVE CARD SIMULATOR
            </span>
            <h2 className="text-lg sm:text-xl font-bold mt-0.5">
              Preview ZelioCard Layouts
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center ig-primary rounded-xl p-1 border ig-border">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
                  viewport === "desktop" ? "bg-[#0095F6] text-white" : "ig-text-secondary"
                }`}
              >
                <Icon name="layout" className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
                  viewport === "mobile" ? "bg-[#0095F6] text-white" : "ig-text-secondary"
                }`}
              >
                <Icon name="smartphone" className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>
            </div>

            <div className="px-3 py-1.5 ig-primary rounded-xl border ig-border text-xs font-mono flex items-center gap-1.5">
              <Icon name="globe" className="w-3.5 h-3.5 text-[#0095F6]" />
              <span>{customHandle}.zeliocard.co</span>
            </div>
          </div>
        </div>

        {/* Template Selector Tabs */}
        <div className="flex gap-2 py-5 overflow-x-auto no-scrollbar border-b ig-border">
          {(Object.keys(TEMPLATES) as CardTemplate[]).map((key) => {
            const t = TEMPLATES[key];
            const isSelected = selectedTemplate === key;
            return (
              <button
                type="button"
                key={key}
                onClick={() => setSelectedTemplate(key)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected ? "bg-[#0095F6] text-white" : "ig-surface ig-text-secondary"
                }`}
              >
                <span>{t.name}</span>
                <span className="ml-1.5 opacity-75 text-[10px]">({t.category})</span>
              </button>
            );
          })}
        </div>

        {/* Live Canvas */}
        <div className="mt-6 flex justify-center">
          <div
            className={`transition-all duration-300 w-full ${
              viewport === "mobile" ? "max-w-[380px]" : "max-w-[680px]"
            }`}
          >
            <div className="bg-[#0B0F14] rounded-2xl border ig-border overflow-hidden shadow-xl text-white">
              <div className="px-4 py-2.5 bg-[#12171E] border-b border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="px-3 py-0.5 rounded-md bg-[#0B0F14] border border-white/10 text-[11px] font-mono text-slate-300">
                  <span className="text-emerald-400">https://</span>
                  <span>{customHandle}.zeliocard.co</span>
                </div>
                <span className="text-[10px] font-mono text-sky-400">100/100</span>
              </div>

              <div className="p-6 sm:p-8 min-h-[320px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0095F6]/20 border border-[#0095F6]/40 text-[10px] font-mono text-sky-300 font-semibold uppercase">
                      {currentTemplate.badge}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Powered by ZelioCard
                    </span>
                  </div>

                  {selectedTemplate === "profile" && (
                    <div className="text-center sm:text-left">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#0095F6] to-indigo-500 flex items-center justify-center font-bold text-lg mb-3 mx-auto sm:mx-0">
                        AC
                      </div>
                      <h3 className="text-xl font-bold">{currentTemplate.headline}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                        {currentTemplate.subline}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2 justify-center sm:justify-start">
                        {["GitHub", "X / Twitter", "Substack", "Cal.com"].map((link) => (
                          <span
                            key={link}
                            className="px-3 py-1.5 rounded-xl bg-white/10 text-xs flex items-center gap-1"
                          >
                            <span>{link}</span>
                            <Icon name="arrow-up-right" className="w-3 h-3 text-sky-300" />
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedTemplate === "waitlist" && (
                    <div>
                      <h3 className="text-2xl font-bold">{currentTemplate.headline}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-2">
                        {currentTemplate.subline}
                      </p>
                      <form onSubmit={handleWaitlistSubmit} className="mt-5 flex flex-col sm:flex-row gap-2">
                        <input
                          type="email"
                          required
                          placeholder="Enter your work email..."
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          className="flex-1 px-4 py-2 rounded-xl bg-[#1D232C] border border-white/15 text-xs text-white"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#0095F6] text-white text-xs font-semibold cursor-pointer"
                        >
                          Join Waitlist
                        </button>
                      </form>
                      {submitted && (
                        <div className="mt-3 text-xs text-emerald-400">
                          ✓ You are #1,421 on the private waitlist!
                        </div>
                      )}
                    </div>
                  )}

                  {selectedTemplate === "business" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center font-bold">
                          MV
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">{currentTemplate.headline}</h3>
                          <p className="text-xs text-sky-300">Horizon Capital · Managing Partner</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300">{currentTemplate.subline}</p>
                    </div>
                  )}

                  {selectedTemplate === "portfolio" && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold">{currentTemplate.headline}</h3>
                      <p className="text-xs sm:text-sm text-slate-300">{currentTemplate.subline}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-3 rounded-xl bg-white/10 text-xs font-semibold">
                          01. Aura Banking OS
                        </div>
                        <div className="p-3 rounded-xl bg-white/10 text-xs font-semibold">
                          02. Kinetix Robotics
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>DOM: 18 nodes</span>
                  <span>22.4 KB</span>
                  <span className="text-emerald-400">SSL Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t ig-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs ig-text-secondary">Simulate Subdomain:</span>
            <input
              type="text"
              value={customHandle}
              onChange={(e) =>
                setCustomHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))
              }
              aria-label="Custom ZelioCard subdomain handle"
              className="px-3 py-1 rounded-lg ig-primary border ig-border text-xs font-mono text-[#0095F6] w-36"
            />
            <span className="text-xs ig-text-muted">.zeliocard.co</span>
          </div>
          <button
            type="button"
            onClick={() => openConsultation(`ZelioCard Setup for ${customHandle}`)}
            className="px-5 py-2 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Claim {customHandle}.zeliocard.co
          </button>
        </div>
      </section>
    </main>
  );
}
