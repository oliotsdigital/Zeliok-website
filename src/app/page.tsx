"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BRAND_INFO,
  PROFILE_NOTES,
  STORY_HIGHLIGHTS,
  GRID_SERVICE_POSTS,
  SHOWCASE_REELS,
  ZELIOVERSE_PRODUCTS,
  SERVICES_MEGA_MENU,
  DIFFERENCE_ITEMS,
  SERVICES_TO_SAAS_FLYWHEEL,
  ADOPTION_LIFECYCLE,
  ServiceCardData,
} from "@/data/website-data";
import { Icon, VerifiedBadge, ZeliokLogo } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

type HomeTab = "services" | "offers" | "zelioverse";

export default function Home() {
  const {
    openConsultation,
    openSolutionFinder,
    openServiceDetail,
    openStory,
    likedPosts,
    savedPosts,
  } = useModals();

  const [noteIdx, setNoteIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<HomeTab>("services");

  const savedServiceList = useMemo(
    () => GRID_SERVICE_POSTS.filter((p) => savedPosts.has(p.id)),
    [savedPosts]
  );

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const order: HomeTab[] = ["services", "offers", "zelioverse"];
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTab(order[(idx + 1) % order.length]);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab(order[(idx - 1 + order.length) % order.length]);
    }
  };

  return (
    <main id="top" className="max-w-[935px] mx-auto px-4 sm:px-6 pt-4 md:pt-10 pb-24 md:pb-10">
      {/* ==================== PROFILE HEADER SECTION ==================== */}
      <section className="flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-14 mb-4 md:mb-7">
        {/* Mobile Top Row (Avatar Left + Name & Stats Right) / Desktop Avatar Column */}
        <div className="flex items-center gap-4 md:contents">
          {/* Avatar + Floating Note Bubble */}
          <div className="relative flex flex-col items-start md:items-center md:ml-6 shrink-0 mt-2 md:mt-2">
            {/* Floating Note Bubble (Clickable to cycle ZELIOK quotes) */}
            <button
              type="button"
              onClick={() => setNoteIdx((i) => (i + 1) % PROFILE_NOTES.length)}
              title="Click to cycle live status note"
              className="note-bubble relative z-10 -mb-3 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl text-[11px] sm:text-xs font-medium max-w-[132px] sm:max-w-[190px] text-left leading-snug hover:scale-[1.03] active:scale-95 transition-transform cursor-pointer"
            >
              <span className="block truncate sm:whitespace-normal">{PROFILE_NOTES[noteIdx]}</span>
            </button>

            {/* Circular Avatar with Gradient Story Ring + Official ZELIOK Logo */}
            <button
              type="button"
              onClick={() => openStory(0)}
              aria-label="View ZELIOK capability highlights"
              className="relative story-ring-zeliok rounded-full p-[3px] md:p-[3.5px] cursor-pointer hover:scale-[1.02] transition-transform focus:outline-none"
            >
              <div className="w-20 h-20 sm:w-32 sm:h-32 md:w-[148px] md:h-[148px] rounded-full p-[3px] md:p-1 ig-primary">
                <div className="w-full h-full rounded-full bg-[#0B0F14] flex items-center justify-center relative overflow-hidden border border-white/10 px-2.5 sm:px-4">
                  <ZeliokLogo adaptive={false} className="w-full h-auto" />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="md:hidden absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] border-2 border-[var(--bg-primary)] flex items-center justify-center text-sm font-bold leading-none"
              >
                +
              </span>
            </button>
          </div>

          {/* Mobile Right Column: Title + Verified + 3-Col Stats */}
          <div className="flex-1 min-w-0 md:hidden pt-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="font-bold text-sm truncate">
                {BRAND_INFO.name} | AI &amp; Software
              </span>
              <VerifiedBadge className="w-4 h-4 text-[#0095F6] shrink-0" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-left">
              <div>
                <div className="font-bold text-sm leading-tight">
                  {GRID_SERVICE_POSTS.length}
                </div>
                <div className="text-[11px] ig-text-secondary">services</div>
              </div>
              <div>
                <div className="font-bold text-sm leading-tight">40+</div>
                <div className="text-[11px] ig-text-secondary">happy clients</div>
              </div>
              <div>
                <div className="font-bold text-sm leading-tight">100%</div>
                <div className="text-[11px] ig-text-secondary">commitment</div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Bio & Desktop Stats Column */}
        <div className="flex-1 w-full">
          {/* Desktop Handle + Verified Badge */}
          <div className="hidden md:flex flex-wrap items-center justify-start gap-2.5 mb-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              {BRAND_INFO.handle}
            </h1>
            <VerifiedBadge className="w-5 h-5 text-[#0095F6]" />
          </div>

          {/* Desktop Display Title */}
          <div className="hidden md:block text-left mb-3">
            <p className="font-semibold text-[15px]">
              {BRAND_INFO.name}{" "}
              <span className="ig-text-muted font-normal mx-1">|</span>{" "}
              AI-First Digital Transformation Partner
            </p>
          </div>

          {/* Desktop Stats Row */}
          <div className="hidden md:flex items-center justify-start gap-8 py-1 mb-3 text-[15px]">
            <div>
              <span className="font-bold">{GRID_SERVICE_POSTS.length}</span>{" "}
              <span className="ig-text-secondary">services</span>
            </div>
            <div>
              <span className="font-bold">40+</span>{" "}
              <span className="ig-text-secondary">happy clients</span>
            </div>
            <div>
              <span className="font-bold">100%</span>{" "}
              <span className="ig-text-secondary">commitment</span>
            </div>
          </div>

          {/* Bio Text (Left-aligned on Mobile & Desktop) */}
          <div className="text-xs sm:text-sm leading-relaxed space-y-1 text-left max-w-xl">
            <p className="ig-text-muted text-xs font-medium">
              AI &amp; Software Infrastructure
            </p>
            <p className="font-semibold sm:font-medium">{BRAND_INFO.acronym}</p>
            <p className="ig-text-secondary">{BRAND_INFO.description}</p>
            <div className="pt-1 flex flex-wrap items-center justify-start gap-3">
              <button
                type="button"
                onClick={openSolutionFinder}
                className="inline-flex items-center gap-1.5 text-[#0095F6] hover:underline font-semibold text-xs sm:text-sm cursor-pointer"
              >
                <Icon name="search" className="w-3.5 h-3.5" />
                <span>Launch AI Solution Architect</span>
              </button>
              <span className="ig-text-muted">·</span>
              <Link
                href="/about"
                className="text-xs font-semibold ig-text-secondary hover:text-[#0095F6] hover:underline"
              >
                About ZELIOK →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MOBILE DASHBOARD CALLOUT CARD ==================== */}
      <button
        type="button"
        onClick={openSolutionFinder}
        className="w-full md:hidden rounded-xl ig-surface px-4 py-3 mb-3 flex items-center justify-between text-left transition-colors cursor-pointer"
      >
        <div>
          <div className="text-xs font-semibold">AI Solution Architect</div>
          <div className="text-[11px] ig-text-secondary">
            Scope custom AI agents, workflows &amp; SaaS tools.
          </div>
        </div>
        <span className="w-2 h-2 rounded-full bg-[#0095F6] shrink-0" />
      </button>

      {/* ==================== WIDE ACTION BUTTONS ==================== */}
      <section className="grid grid-cols-2 gap-2 sm:gap-3 mb-5 md:mb-8 max-w-3xl mx-auto">
        <button
          type="button"
          onClick={() => openConsultation("Strategy Call — ZELIOK Discovery")}
          className="py-2 md:py-2.5 px-4 rounded-lg md:rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-xs sm:text-sm transition-all active:scale-[0.99] shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Get a Consultation</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("offers");
            document.getElementById("contentTabs")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="py-2 md:py-2.5 px-4 rounded-lg md:rounded-xl ig-surface font-semibold text-xs sm:text-sm transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Explore Offers</span>
        </button>
      </section>

      {/* ==================== STORY HIGHLIGHTS ROW ==================== */}
      <section aria-label="Capability highlights" className="mb-4 md:mb-8">
        <div className="flex items-center justify-start sm:justify-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar py-2 px-0.5">
          {STORY_HIGHLIGHTS.map((h, idx) => (
            <button
              type="button"
              key={h.id}
              onClick={() => openStory(idx)}
              className="flex flex-col items-center gap-1.5 sm:gap-2 shrink-0 group cursor-pointer focus:outline-none"
            >
              <div className="story-ring rounded-full p-[2px] sm:p-[2.5px] group-hover:scale-105 transition-transform">
                <div className="w-15 h-15 sm:w-[74px] sm:h-[74px] rounded-full p-[3px] ig-primary">
                  <div className="w-full h-full rounded-full ig-surface flex items-center justify-center text-[#0095F6]">
                    <Icon name={h.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                </div>
              </div>
              <span className="text-[11px] sm:text-xs font-medium tracking-tight max-w-[74px] truncate">
                {h.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== ACCESSIBLE CONTENT TABS BAR ==================== */}
      <div
        id="contentTabs"
        role="tablist"
        aria-label="ZELIOK portfolio views"
        className="border-b sm:border-b-0 sm:border-t ig-border flex items-center justify-around sm:justify-center sm:gap-16 -mx-4 sm:mx-0"
      >
        {[
          { id: "services" as HomeTab, label: "Services", icon: "grid" },
          { id: "offers" as HomeTab, label: "Offers", icon: "reels" },
          { id: "zelioverse" as HomeTab, label: "Zelioverse", icon: "layers" },
        ].map((tab, idx) => {
          const selected = activeTab === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              aria-label={tab.label}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 py-3 sm:py-3.5 px-3 sm:px-4 border-b-2 sm:border-b-0 sm:border-t-2 sm:-mt-[1px] text-xs font-semibold tracking-widest uppercase transition-all cursor-pointer ${
                selected
                  ? "border-current ig-text-primary"
                  : "border-transparent ig-text-muted hover:opacity-80"
              }`}
            >
              <Icon name={tab.icon} className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: 3x3 INSTAGRAM SERVICES GRID ==================== */}
      <section
        role="tabpanel"
        aria-labelledby="tab-services"
        hidden={activeTab !== "services"}
        className="pt-0.5 sm:pt-2"
      >
        <div className="hidden sm:flex items-center justify-between gap-2 mb-3 px-1">
          <span className="text-[11px] ig-text-muted font-mono">
            CLICK ANY SERVICE TO INSPECT CAPABILITIES &amp; DELIVERABLES
          </span>
          <Link
            href="/services"
            className="text-xs font-medium text-[#0095F6] hover:underline"
          >
            Full 7-Category Directory →
          </Link>
        </div>

        {/* 3x3 Grid (Edge-to-edge 3:4 portrait on mobile like screenshot, rounded square on desktop) */}
        <div className="grid grid-cols-3 gap-0.5 sm:gap-4 -mx-4 sm:mx-0">
          {GRID_SERVICE_POSTS.map((card: ServiceCardData, idx: number) => {
            const isLiked = likedPosts.has(card.id);
            const displayLikes = (card.likes ?? 280) + (isLiked ? 1 : 0);

            return (
              <article
                key={card.id}
                onClick={() => openServiceDetail(card)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openServiceDetail(card);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${card.title}`}
                className={`group relative aspect-[3/4] sm:aspect-square rounded-none sm:rounded-xl overflow-hidden cursor-pointer border-0 sm:border ig-border bg-gradient-to-br ${
                  card.gradient || "from-sky-600 via-blue-700 to-indigo-950"
                } select-none focus:outline-none focus:ring-2 focus:ring-[#0095F6]`}
              >
                {card.image && (
                  <>
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 33vw, 300px"
                      className="object-cover object-center opacity-45 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/50" />
                  </>
                )}

                <div className="absolute inset-0 tech-grid-bg opacity-80 pointer-events-none" />

                {/* Pinned Icon (Top Right for Flagship Pillars) */}
                {card.flagship && (
                  <div
                    className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10 text-white/90 drop-shadow"
                    title="Flagship Pillar"
                  >
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-45" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 3H8v2h1v6l-2 2v2h4v6l1 1 1-1v-6h4v-2l-2-2V5h1V3z" />
                    </svg>
                  </div>
                )}

                {/* Card Main Content */}
                <div className="relative z-10 h-full p-2 sm:p-4 flex flex-col justify-between text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] sm:text-[10px] font-mono uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded bg-black/45 backdrop-blur-sm border border-white/15 truncate max-w-[85%]">
                      {card.shortTag || card.badge}
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center px-0.5">
                    <div className="mb-1.5 sm:mb-2.5 w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon
                        name={
                          card.visualType === "agents"
                            ? "bot"
                            : card.visualType === "saas"
                            ? "code"
                            : card.visualType === "enterprise"
                            ? "building"
                            : card.visualType === "consulting"
                            ? "compass"
                            : card.visualType === "growth"
                            ? "trending-up"
                            : card.visualType === "infrastructure"
                            ? "server"
                            : card.visualType === "zelioverse"
                            ? "layers"
                            : "plug"
                        }
                        className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                      />
                    </div>
                    <h2 className="font-bold text-[11px] sm:text-sm md:text-base leading-tight tracking-tight drop-shadow-sm line-clamp-2">
                      {card.title}
                    </h2>
                  </div>

                  <div className="hidden sm:flex items-center justify-between text-[10px] font-mono text-white/85 pt-2 border-t border-white/15">
                    <span className="truncate">{card.timelineBadge || card.details.typicalTimeline}</span>
                    <span>0{idx + 1}</span>
                  </div>
                </div>

                {/* Instagram Hover Overlay */}
                <div className="absolute inset-0 z-20 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-3 text-white text-center">
                  <div className="flex items-center gap-4 font-bold text-xs sm:text-sm mb-2">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-[#FF3040]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                      {displayLikes}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="check" className="w-4 h-4 text-emerald-400" />
                      Scope
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-sky-300 bg-white/10 px-2.5 py-1 rounded-full">
                    {card.timelineBadge || "Inspect Deliverables"}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ==================== TAB 2: OFFERS (TURNKEY OFFERINGS & CAPABILITIES) ==================== */}
      <section
        role="tabpanel"
        aria-labelledby="tab-offers"
        hidden={activeTab !== "offers"}
        className="pt-5 space-y-6"
      >
        {/* User's Saved / Bookmarked Posts */}
        {savedServiceList.length > 0 && (
          <div className="rounded-2xl border ig-border p-5 ig-elevated">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold flex items-center gap-2">
                <Icon name="bookmark" className="w-4 h-4 text-[#0095F6]" />
                <span>Your Bookmarked Capabilities ({savedServiceList.length})</span>
              </h2>
              <span className="text-[11px] font-mono ig-text-muted">Click to inspect</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {savedServiceList.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => openServiceDetail(item)}
                  className="p-3.5 rounded-xl border ig-border ig-primary hover:border-[#0095F6] text-left transition-colors cursor-pointer"
                >
                  <span className="text-[10px] font-mono text-[#0095F6] uppercase block">
                    {item.shortTag || item.badge}
                  </span>
                  <div className="font-bold text-sm mt-0.5">{item.title}</div>
                  <div className="text-xs ig-text-secondary mt-1 line-clamp-1">
                    {item.subtitle}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Turnkey Market Entry Offerings */}
        <div>
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">Primary Market Entry Offerings</h2>
              <p className="text-xs ig-text-secondary">
                Turnkey deployments engineered to solve immediate operational bottlenecks.
              </p>
            </div>
            <Link
              href="/solutions"
              className="text-[11px] font-mono px-2.5 py-1 rounded-lg ig-surface self-start text-[#0095F6] hover:underline"
            >
              EXPLORE AI SOLUTIONS &amp; PLATFORMS →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SHOWCASE_REELS.map((reel) => (
              <div
                key={reel.id}
                className={`rounded-2xl overflow-hidden border ig-border bg-gradient-to-b ${reel.gradient} text-white p-5 flex flex-col justify-between min-h-[300px] relative`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                    {reel.tag}
                  </span>
                  <span className="text-[11px] font-mono text-sky-300">{reel.timeframe}</span>
                </div>

                <div className="my-4 space-y-3">
                  <h3 className="text-lg font-bold leading-snug">{reel.title}</h3>
                  <div className="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2 text-xs">
                    <div>
                      <span className="text-rose-400 font-mono text-[10px] uppercase block">
                        Operational Friction
                      </span>
                      <p className="text-white/80">{reel.challenge}</p>
                    </div>
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-emerald-400 font-mono text-[10px] uppercase block">
                        ZELIOK Deployment
                      </span>
                      <p className="text-white font-medium">{reel.outcome}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/15">
                  <span className="font-mono text-sm font-bold text-sky-300">
                    {reel.metric}
                  </span>
                  <div className="flex items-center gap-3">
                    <Link href={reel.href} className="text-xs font-semibold hover:underline">
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => openConsultation(reel.title)}
                      className="text-xs font-semibold text-sky-300 hover:underline cursor-pointer"
                    >
                      Scope →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The ZELIOK Difference (4 Pillars) */}
        <div className="rounded-2xl border ig-border p-5 sm:p-6 ig-elevated">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b ig-border">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#0095F6] font-semibold">
                WHY ZELIOK
              </span>
              <h2 className="text-lg sm:text-xl font-bold mt-0.5">
                AI-First. Full-Lifecycle. Data Sovereign.
              </h2>
              <p className="text-xs sm:text-sm ig-text-secondary mt-1 max-w-2xl">
                {BRAND_INFO.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openConsultation("Architecture Blueprint Walkthrough")}
              className="px-4 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold shrink-0 cursor-pointer"
            >
              Start Scoping Call
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
            {DIFFERENCE_ITEMS.map((diff) => (
              <div key={diff.id} className="p-4 rounded-xl border ig-border ig-primary">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#0095F6]/12 text-[#0095F6] flex items-center justify-center">
                    <Icon name={diff.icon} className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase">
                    {diff.badge}
                  </span>
                </div>
                <h3 className="font-bold text-sm mb-1">{diff.title}</h3>
                <p className="text-xs ig-text-secondary leading-relaxed">{diff.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 7-Category Capabilities Matrix */}
        <div className="rounded-2xl border ig-border p-5 sm:p-6 ig-elevated">
          <div className="flex items-center justify-between pb-4 border-b ig-border">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#0095F6] font-semibold">
                7 CORE DISCIPLINES
              </span>
              <h2 className="text-lg font-bold mt-0.5">Full Service Portfolio</h2>
            </div>
            <Link href="/services" className="text-xs font-semibold text-[#0095F6] hover:underline">
              Explore All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-4">
            {SERVICES_MEGA_MENU.map((cat) => (
              <Link
                key={cat.id}
                href={cat.slug}
                className="p-4 rounded-xl border ig-border ig-primary hover:border-[#0095F6] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#0095F6]">
                      {cat.num} {"//"} {cat.shortTitle}
                    </span>
                    {cat.flagship && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0095F6]/15 text-[#0095F6]">
                        Flagship
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-sm mt-1">{cat.fullTitle}</h3>
                  <p className="text-xs ig-text-secondary mt-1">{cat.tagline}</p>
                </div>
                <div className="mt-3 pt-2.5 border-t ig-border flex flex-wrap gap-1.5">
                  {cat.highlightItems.map((item) => (
                    <span key={item} className="text-[10px] px-2 py-0.5 rounded ig-surface">
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 4-Step AI Adoption Lifecycle */}
        <div className="rounded-2xl border ig-border p-5 sm:p-6 ig-elevated">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#0095F6] font-semibold">
            EXECUTION FRAMEWORK
          </span>
          <h2 className="text-base sm:text-lg font-bold mt-0.5 mb-4">
            4-Step AI Adoption Lifecycle
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ADOPTION_LIFECYCLE.map((step) => (
              <div key={step.step} className="p-3.5 rounded-xl border ig-border ig-primary">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">
                    <span className="font-mono text-[#0095F6] mr-1.5">{step.step}</span>
                    {step.title}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-500">
                    {step.deliverable}
                  </span>
                </div>
                <p className="text-[11px] ig-text-secondary mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TAB 3: ZELIOVERSE PRODUCT SUITE ==================== */}
      <section
        role="tabpanel"
        aria-labelledby="tab-zelioverse"
        hidden={activeTab !== "zelioverse"}
        className="pt-5 space-y-6"
      >
        {/* Zelioverse Banner */}
        <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden border ig-border">
          <Image
            src="/images/zelioverse.jpg"
            alt="Zelioverse Multi-Device Product Ecosystem"
            fill
            sizes="(max-width: 935px) 100vw, 935px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between p-6 text-white">
            <div>
              <span className="text-[10px] font-mono text-sky-300 uppercase tracking-widest block">
                ZELIOVERSE ECOSYSTEM
              </span>
              <h2 className="text-xl sm:text-2xl font-bold mt-1">
                Beyond Services. Proprietary Software Products.
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-block px-4 py-2 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold shrink-0"
            >
              Open Zelioverse Hub →
            </Link>
          </div>
        </div>

        {/* Zelioverse 4 Products Grid */}
        <div className="rounded-2xl border ig-border p-5 sm:p-6 ig-elevated">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b ig-border">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#0095F6] font-semibold">
                PROPRIETARY SAAS SUITE
              </span>
              <h3 className="text-lg font-bold mt-0.5">
                ZelioForms · ZelioSite · ZelioCMS · ZelioCard
              </h3>
            </div>
            <button
              type="button"
              onClick={() => openConsultation("Zelioverse Early Access")}
              className="px-4 py-2 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold self-start sm:self-auto cursor-pointer"
            >
              Request Early Access
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
            {ZELIOVERSE_PRODUCTS.map((prod) => (
              <Link
                key={prod.id}
                href={prod.href}
                className="p-4 rounded-xl border ig-border ig-primary hover:border-[#0095F6] transition-colors flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0095F6]/12 border border-[#0095F6]/25 text-[#0095F6] flex items-center justify-center shrink-0">
                  <Icon name={prod.icon} className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-sm group-hover:text-[#0095F6] transition-colors">
                      {prod.name}
                    </h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full ig-surface ig-text-secondary">
                      {prod.badge}
                    </span>
                  </div>
                  <p className="text-xs font-medium mt-0.5">{prod.tagline}</p>
                  <p className="text-xs ig-text-secondary mt-1 leading-relaxed">
                    {prod.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Services-to-SaaS Flywheel */}
        <div className="rounded-2xl border ig-border p-5 sm:p-6 ig-elevated">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#0095F6] font-semibold">
            OPERATING MODEL
          </span>
          <h3 className="text-base sm:text-lg font-bold mt-0.5 mb-4">
            The Services-to-SaaS Flywheel
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {SERVICES_TO_SAAS_FLYWHEEL.map((s) => (
              <div key={s.step} className="p-3.5 rounded-xl border ig-border ig-primary">
                <span className="font-mono text-xs font-bold text-[#0095F6]">{s.step}</span>
                <div className="text-xs font-bold mt-1">{s.title}</div>
                <div className="text-[11px] ig-text-secondary mt-1 leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
