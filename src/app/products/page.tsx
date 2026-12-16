"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES_TO_SAAS_FLYWHEEL } from "@/data/website-data";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

const PRODUCTS = {
  forms: {
    id: "zelioforms",
    name: "ZelioForms",
    badge: "CONVERSATIONAL FORMS & WORKFLOWS",
    tagline: "Forms that adapt and think.",
    desc: "ZelioForms moves beyond static fields into intelligent conversational flows. Questions branch dynamically based on responder sentiment and data, instantly triggering automated backend workflows.",
    features: [
      "AI-Generated Dynamic Fields & Validation",
      "Conditional Branching & Logic Trees",
      "Instant Webhook & CRM Sync",
      "Built-in Analytics & Abandonment Tracking",
    ],
    previewHeadline: "Interactive Data Intake Demo",
    previewSnippet: `{
  "form_id": "form_client_onboard_01",
  "status": "active",
  "fields": [
    { "type": "ai_adaptive", "prompt": "Describe your workflow bottleneck" },
    { "type": "sentiment_analysis", "auto_tag": "high_priority" }
  ],
  "routing": "webhook -> n8n -> salesforce"
}`,
  },
  site: {
    id: "zeliosite",
    name: "ZelioSite",
    badge: "AI DIGITAL PUBLISHING",
    tagline: "High-performance websites without code bloat.",
    desc: "ZelioSite empowers marketing and product teams to assemble, customize, and publish blazing-fast web experiences with sub-second page loads, automated SEO, and native localization.",
    features: [
      "Visual Block Canvas with Next.js Generation",
      "Automatic Image Optimization & CDN Edge Caching",
      "Built-in A/B Testing & Conversion Analytics",
      "Custom Domain & SSL Provisioning in 60s",
    ],
    previewHeadline: "Global Edge Publishing Canvas",
    previewSnippet: `// ZelioSite Edge SSR Deployment
export default async function Page() {
  const content = await fetchEdgeContent("campaign_q3");
  return <DigitalExperience blocks={content.blocks} cdn="edge-global" />;
}`,
  },
  cms: {
    id: "zeliocms",
    name: "ZelioCMS",
    badge: "HEADLESS CONTENT API",
    tagline: "Structured content for any digital surface.",
    desc: "ZelioCMS separates content from presentation. Manage all structured data, blog entries, product catalogs, and localized strings in one unified headless engine distributed via GraphQL and REST APIs.",
    features: [
      "Strict Schema Typing & Validation",
      "Granular Role-Based Permissions & Draft Staging",
      "Omnichannel Distribution (Web, Mobile, Agents)",
      "Instant Global GraphQL & REST Endpoints",
    ],
    previewHeadline: "Universal GraphQL Content Schema",
    previewSnippet: `query GetEnterpriseArticles {
  articles(filter: { published: true, category: "AI" }) {
    id
    title
    localizedContent(locale: "en-US")
    vectorEmbeddingId
  }
}`,
  },
  card: {
    id: "zeliocard",
    name: "ZelioCard",
    badge: "RESPONSIVE ONE-PAGE SITES & PROFILES",
    tagline: "Ultra-fast, responsive one-page sites for anything.",
    desc: "ZelioCard is a lightweight, responsive one-page site and digital card builder. Build personal profiles, product landing pages, portfolios, or quick lead capture cards in minutes with custom domains, zero code bloat, and sub-second loading.",
    features: [
      "Fully Responsive One-Page Canvas (Mobile, Tablet, Desktop)",
      "Modular Profiles, Portfolios & Digital Business Cards",
      "Built-in Forms, Stripe Payments & Instant Webhooks",
      "Custom Apex Domain & Free Edge SSL in 30 Seconds",
    ],
    previewHeadline: "Declarative Single-Page Card Engine",
    previewSnippet: `{
  "card_id": "card_profile_alex",
  "template": "minimal_developer_profile",
  "domain": "alex.zeliocard.co",
  "elements": [
    { "type": "avatar", "src": "/images/portrait.jpg", "shape": "circle" },
    { "type": "bio", "title": "Alex Chen", "role": "AI Systems Engineer" },
    { "type": "links", "items": ["GitHub", "LinkedIn", "Schedule Call"] }
  ],
  "performance": { "ttfb": "18ms", "lighthouse": 100 }
}`,
  },
};

export default function ProductsPage() {
  const { openConsultation } = useModals();
  const [activeTab, setActiveTab] = useState<"forms" | "site" | "cms" | "card">("forms");

  const current = PRODUCTS[activeTab];

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          THE PROPRIETARY PRODUCT SUITE
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          The Zelioverse Ecosystem.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          Beyond technology services. Our Services-to-SaaS flywheel turns real client operational challenges into scalable, reusable software platforms.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("Zelioverse Early Access")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Request Early Access
          </button>
          <a
            href="#flywheel"
            className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold"
          >
            How the Flywheel Works
          </a>
        </div>
      </section>

      {/* Featured Multi-Device Image */}
      <section className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden border ig-border">
        <Image
          src="/images/zelioverse.jpg"
          alt="Zelioverse Multi-Device Suite"
          fill
          sizes="(max-width: 935px) 100vw, 935px"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end p-6 sm:p-8 text-white">
          <div>
            <span className="text-[10px] font-mono text-sky-300 uppercase tracking-widest block">
              ZELIOVERSE PLATFORM ENGINE
            </span>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">
              ZelioForms · ZelioSite · ZelioCMS · ZelioCard
            </h2>
          </div>
        </div>
      </section>

      {/* Interactive Product Suite Tabs */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <div className="flex gap-2 pb-5 border-b ig-border overflow-x-auto no-scrollbar">
          {[
            { id: "forms", label: "ZelioForms", badge: "Smart Forms" },
            { id: "site", label: "ZelioSite", badge: "Web Publishing" },
            { id: "cms", label: "ZelioCMS", badge: "Headless Content" },
            { id: "card", label: "ZelioCard", badge: "One-Page Sites" },
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "forms" | "site" | "cms" | "card")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-[#0095F6] text-white"
                  : "ig-surface ig-text-secondary"
              }`}
            >
              <span>{tab.label}</span>
              <span className="ml-1.5 opacity-75 text-[10px]">({tab.badge})</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
              {current.badge}
            </span>
            <h3 className="text-2xl font-bold tracking-tight mt-1">{current.name}</h3>
            <p className="text-sm font-medium mt-1">{current.tagline}</p>
            <p className="text-xs sm:text-sm ig-text-secondary mt-2.5 leading-relaxed">
              {current.desc}
            </p>

            <div className="mt-5 space-y-2">
              {current.features.map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-xs">
                  <Icon name="check" className="w-4 h-4 text-[#0095F6] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openConsultation(`Early Access: ${current.name}`)}
                className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
              >
                Join {current.name} Beta
              </button>
              <Link
                href={`/products/${current.id}`}
                className="px-4 py-2.5 rounded-xl ig-surface text-xs font-semibold flex items-center gap-1"
              >
                <span>Explore {current.name} Page</span>
                <Icon name="arrow-up-right" className="w-3.5 h-3.5 text-[#0095F6]" />
              </Link>
            </div>
          </div>

          <div className="rounded-xl bg-[#0B0F14] text-white p-5 border ig-border font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[10px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-sky-400">{current.previewHeadline}</span>
            </div>
            <pre className="mt-4 text-[11px] leading-relaxed text-slate-300 overflow-x-auto no-scrollbar">
              {current.previewSnippet}
            </pre>
          </div>
        </div>
      </section>

      {/* Services-to-SaaS Flywheel */}
      <section id="flywheel" className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <h2 className="text-xl font-bold tracking-tight mb-1">
          The Services-to-SaaS Flywheel
        </h2>
        <p className="text-xs sm:text-sm ig-text-secondary mb-5">
          We combine immediate client project value with long-term intellectual property development.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SERVICES_TO_SAAS_FLYWHEEL.map((item) => (
            <div key={item.step} className="p-4 rounded-xl border ig-border ig-primary">
              <span className="font-mono text-base font-bold text-[#0095F6]">
                {item.step}
              </span>
              <h4 className="text-sm font-bold mt-1.5">{item.title}</h4>
              <p className="text-[11px] ig-text-secondary mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
