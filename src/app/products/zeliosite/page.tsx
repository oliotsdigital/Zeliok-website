"use client";

import React from "react";
import Link from "next/link";
import { useModals } from "@/context/ModalContext";

export default function ZelioSitePage() {
  const { openConsultation } = useModals();

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs ig-text-secondary">
        <Link href="/products" className="hover:text-[#0095F6] transition-colors">
          Zelioverse Suite
        </Link>
        <span>/</span>
        <span className="text-[#0095F6] font-semibold">ZelioSite</span>
      </nav>

      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase tracking-wider block mb-1.5">
          ZELIOVERSE PLATFORM ENGINE · AI WEB BUILDER
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
          ZelioSite — High-performance web publishing without code bloat.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          ZelioSite empowers marketing and product teams to assemble, customize, and publish blazing-fast web experiences with sub-second page loads, automated SEO, and native multi-language localization.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("ZelioSite Beta Access")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Request ZelioSite Access →
          </button>
          <Link href="/products" className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold">
            Compare Product Suite
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <div className="flex items-center justify-between pb-4 border-b ig-border">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
              EDGE SSR &amp; VISUAL CANVAS
            </span>
            <h2 className="text-lg font-bold mt-0.5">Zero-Latency Global Distribution</h2>
          </div>
          <span className="text-xs font-mono text-emerald-500">Anycast CDN Active</span>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: "Visual Block Builder",
              desc: "Intuitive drag-and-drop visual block canvas that outputs pure, high-performance React and Next.js code.",
            },
            {
              title: "Automatic Image & Asset Optimization",
              desc: "Images converted to AVIF/WebP on the fly and served from global edge nodes with instant cache purging.",
            },
            {
              title: "Automated SEO & Structured Data",
              desc: "JSON-LD schema markup, canonical links, OpenGraph metadata, and XML sitemaps generated deterministically.",
            },
          ].map((f) => (
            <div key={f.title} className="p-5 rounded-xl border ig-border ig-primary">
              <h3 className="text-sm font-bold">{f.title}</h3>
              <p className="text-xs ig-text-secondary mt-2 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
