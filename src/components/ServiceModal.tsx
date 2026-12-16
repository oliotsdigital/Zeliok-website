"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ServiceCardData } from "@/data/website-data";
import { Icon, VerifiedBadge, ZeliokMark } from "./icons";
import { useNativeDialog } from "@/hooks/useNativeDialog";

interface ServiceModalProps {
  card: ServiceCardData | null;
  onClose: () => void;
  onBookConsultation: (serviceTitle: string) => void;
  isLiked?: boolean;
  isSaved?: boolean;
  onToggleLike?: (id: string) => void;
  onToggleSave?: (id: string) => void;
  onCopyLink?: (href: string) => void;
}

export function ServiceModal({
  card,
  onClose,
  onBookConsultation,
  isLiked = false,
  isSaved = false,
  onToggleLike,
  onToggleSave,
  onCopyLink,
}: ServiceModalProps) {
  const dialogRef = useNativeDialog(Boolean(card), onClose);
  const [popHeart, setPopHeart] = useState(false);

  const handleHeartClick = () => {
    if (!card || !onToggleLike) return;
    if (!isLiked) {
      setPopHeart(true);
      setTimeout(() => setPopHeart(false), 380);
    }
    onToggleLike(card.id);
  };

  const likesCount = (card?.likes ?? 280) + (isLiked ? 1 : 0);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={card ? "service-modal-title" : undefined}
      className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border ig-border ig-elevated ig-text-primary"
    >
      {card && (
        <div className="flex flex-col md:flex-row max-h-[88dvh]">
          {/* Left Visual Preview Panel (Instagram Post Visual) */}
          <div
            className={`md:w-[52%] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[250px] md:min-h-[500px] text-white bg-gradient-to-br ${
              card.gradient || "from-sky-600 via-blue-700 to-indigo-950"
            }`}
          >
            {card.image && (
              <>
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover object-center opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/55" />
              </>
            )}
            <div className="absolute inset-0 tech-grid-bg opacity-80 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/45 border border-white/15">
                {card.shortTag || card.badge}
              </span>
              {card.flagship && (
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-[#0095F6]/30 border border-[#0095F6]/50 text-sky-200 font-semibold">
                  Flagship Pillar
                </span>
              )}
            </div>

            <div className="relative z-10 my-auto py-5 flex flex-col items-center text-center">
              <h1
                id="service-modal-title"
                className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2 drop-shadow-sm"
              >
                {card.title}
              </h1>
              <p className="text-xs sm:text-sm text-white/85 max-w-sm leading-relaxed mb-3">
                {card.details.tagline}
              </p>
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-mono font-semibold text-sky-200">
                {card.timelineBadge || card.details.typicalTimeline}
              </span>
            </div>

            <div className="relative z-10 p-3.5 rounded-xl bg-black/45 backdrop-blur-md border border-white/15 text-xs">
              <span className="text-[10px] font-mono uppercase text-emerald-400 block mb-1">
                Key Deliverables
              </span>
              <ul className="space-y-1 text-white/95 font-medium">
                {card.details.deliverables.slice(0, 3).map((del, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-sky-400">✓</span>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Instagram Caption & Engagement Panel */}
          <div className="md:w-[48%] flex flex-col justify-between border-t md:border-t-0 md:border-l ig-border max-h-[52dvh] md:max-h-[88dvh] ig-elevated">
            {/* Post Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b ig-border shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full story-ring-zeliok p-[2px]">
                  <div className="w-full h-full rounded-full ig-primary flex items-center justify-center p-1">
                    <ZeliokMark className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold">zeliok.ai</span>
                    <VerifiedBadge className="w-3.5 h-3.5 text-[#0095F6]" />
                  </div>
                  <p className="text-[11px] ig-text-muted">
                    {card.details.typicalTimeline}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg ig-surface text-xs font-bold cursor-pointer"
                aria-label="Close service post"
              >
                <Icon name="x" className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Caption Body */}
            <div className="p-4 overflow-y-auto space-y-3.5 text-xs sm:text-[13px] leading-relaxed flex-1">
              <div>
                <span className="font-bold mr-1.5">zeliok.ai</span>
                <span className="font-semibold text-[#0095F6]">{card.badge}</span>
              </div>

              {card.problemSummary && (
                <div className="p-3 rounded-xl ig-surface space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-500 font-bold block">
                    01 // The Challenge
                  </span>
                  <p className="ig-text-secondary">{card.problemSummary}</p>
                </div>
              )}

              <div className="p-3 rounded-xl ig-surface space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#0095F6] font-bold block">
                  02 // ZELIOK Implementation
                </span>
                <p>{card.details.description}</p>
              </div>

              <div className="p-3 rounded-xl border ig-border space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-500 font-bold block">
                  03 // Capabilities Included
                </span>
                <ul className="space-y-1.5">
                  {card.details.capabilities.map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs">
                      <Icon name="check" className="w-3.5 h-3.5 text-[#0095F6] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {card.details.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md ig-surface text-[11px] font-mono text-[#0095F6] font-medium"
                  >
                    #{tech.replace(/\s+/g, "")}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Bar + Direct CTA */}
            <div className="p-4 border-t ig-border space-y-3 shrink-0 ig-primary">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleHeartClick}
                    className="hover:opacity-75 transition-transform active:scale-125 cursor-pointer"
                    aria-label={isLiked ? "Unlike service" : "Like service"}
                  >
                    <svg
                      className={`w-6 h-6 ${popHeart ? "animate-heart" : ""}`}
                      fill={isLiked ? "#FF3040" : "none"}
                      stroke={isLiked ? "#FF3040" : "currentColor"}
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookConsultation(card.title);
                    }}
                    className="hover:opacity-75 cursor-pointer"
                    aria-label="Inquire about this service"
                  >
                    <Icon name="message" className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onCopyLink?.(card.routeHref || "/services")}
                    className="hover:opacity-75 cursor-pointer"
                    title="Copy service link"
                    aria-label="Copy service link"
                  >
                    <Icon name="send" className="w-6 h-6" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSave?.(card.id)}
                  className="hover:opacity-75 cursor-pointer"
                  aria-label={isSaved ? "Remove from saved blueprints" : "Save blueprint"}
                >
                  <svg
                    className="w-6 h-6"
                    fill={isSaved ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">{likesCount} teams bookmarked this</span>
                <span className="font-mono text-[11px] text-emerald-500 font-semibold">
                  {card.timelineBadge || "Turnkey Scope"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookConsultation(card.title);
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
                >
                  Discuss This Solution →
                </button>
                {card.routeHref && (
                  <Link
                    href={card.routeHref}
                    onClick={onClose}
                    className="py-2.5 px-3.5 rounded-xl ig-surface font-semibold text-xs transition-all"
                  >
                    Full Page
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
