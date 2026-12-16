"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SERVICES_MEGA_MENU } from "@/data/website-data";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

export default function ServicesPage() {
  const { openConsultation } = useModals();
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredCategories =
    selectedFilter === "all"
      ? SERVICES_MEGA_MENU
      : selectedFilter === "flagship"
      ? SERVICES_MEGA_MENU.filter((c) => c.flagship)
      : SERVICES_MEGA_MENU.filter((c) => !c.flagship);

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      {/* Header Card */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          OUR SERVICE PORTFOLIO
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          Comprehensive Services. Engineered for Modern Business.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          We structure our capabilities across seven core disciplines, with AI &amp; Automation, Software Engineering, and Enterprise Systems serving as our three flagship pillars.
        </p>

        {/* Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All 7 Categories" },
            { id: "flagship", label: "Three Flagship Pillars" },
            { id: "supporting", label: "Supporting Capabilities" },
          ].map((f) => (
            <button
              type="button"
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedFilter === f.id
                  ? "bg-[#0095F6] text-white"
                  : "ig-surface ig-text-secondary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Strategic Prioritization Banner */}
      <section className="rounded-2xl border border-[#0095F6]/35 p-6 ig-elevated flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-xl">
          <span className="text-[11px] font-mono font-bold text-[#0095F6] tracking-wider uppercase block">
            STRATEGIC PRIORITIZATION
          </span>
          <h2 className="text-lg sm:text-xl font-bold mt-0.5">
            Active Market Entry Offerings
          </h2>
          <p className="text-xs sm:text-sm ig-text-secondary mt-1.5 leading-relaxed">
            While ZELIOK covers the full digital transformation lifecycle, our primary market entry focuses on AI Automation for SMEs, AI Chatbots &amp; Assistants, Custom Web/Mobile Software, and CRM Implementation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openConsultation("Services Strategy Session")}
          className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold shrink-0 cursor-pointer"
        >
          Schedule Scoping Call →
        </button>
      </section>

      {/* 7 Services Detailed Cards */}
      <section className="space-y-4">
        {filteredCategories.map((cat) => (
          <div
            key={cat.id}
            id={cat.id}
            className={`rounded-2xl p-6 sm:p-7 border scroll-mt-20 ig-elevated ${
              cat.flagship ? "border-[#0095F6]/45" : "ig-border"
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="lg:w-[46%]">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-[#0095F6]">
                    {cat.num}.
                  </span>
                  <span className="text-[11px] font-mono font-bold ig-text-muted uppercase">
                    Priority: {cat.priority}
                  </span>
                  {cat.flagship && (
                    <span className="px-2 py-0.5 rounded-full bg-[#0095F6]/15 text-[#0095F6] text-[10px] font-mono font-semibold uppercase">
                      Flagship Pillar
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                  {cat.fullTitle}
                </h3>
                <p className="text-xs sm:text-sm ig-text-secondary mt-2 leading-relaxed">
                  {cat.tagline}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openConsultation(cat.fullTitle)}
                    className="px-4 py-2 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Discuss {cat.shortTitle}</span>
                    <Icon name="arrow-up-right" className="w-3.5 h-3.5" />
                  </button>
                  {cat.id === "zelioverse" && (
                    <Link
                      href="/products"
                      className="px-4 py-2 rounded-xl ig-surface text-xs font-semibold"
                    >
                      Explore Zelioverse →
                    </Link>
                  )}
                </div>
              </div>

              <div className="lg:w-[54%] rounded-xl border ig-border ig-primary p-4 sm:p-5">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider mb-3 flex items-center gap-2 text-[#0095F6]">
                  <Icon name="check" className="w-4 h-4" />
                  <span>Sub-Services &amp; Capabilities</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {cat.allItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 p-2 rounded-lg ig-surface"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0095F6] mt-1.5 shrink-0" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
