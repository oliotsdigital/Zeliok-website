"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { STORY_HIGHLIGHTS } from "@/data/website-data";
import { Icon, VerifiedBadge, ZeliokMark } from "./icons";
import { useNativeDialog } from "@/hooks/useNativeDialog";

interface StoryModalProps {
  initialIndex: number | null;
  onClose: () => void;
  onDeployOutcome: (topic: string) => void;
}

export function StoryModal({
  initialIndex,
  onClose,
  onDeployOutcome,
}: StoryModalProps) {
  const isOpen = initialIndex !== null;
  const [stepOffset, setStepOffset] = useState(0);

  const handleClose = useCallback(() => {
    setStepOffset(0);
    onClose();
  }, [onClose]);

  const dialogRef = useNativeDialog(isOpen, handleClose);

  const currentIdx = Math.max(
    0,
    Math.min((initialIndex ?? 0) + stepOffset, STORY_HIGHLIGHTS.length - 1)
  );

  const nextStory = useCallback(() => {
    if (currentIdx < STORY_HIGHLIGHTS.length - 1) {
      setStepOffset((o) => o + 1);
    } else {
      handleClose();
    }
  }, [currentIdx, handleClose]);

  const prevStory = useCallback(() => {
    if (currentIdx > 0) {
      setStepOffset((o) => o - 1);
    }
  }, [currentIdx]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(nextStory, 5500);
    return () => clearTimeout(timer);
  }, [isOpen, currentIdx, nextStory]);

  const item = STORY_HIGHLIGHTS[currentIdx] || STORY_HIGHLIGHTS[0];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="story-modal-title"
      className="w-full max-w-[400px] h-[640px] max-h-[88dvh] rounded-3xl overflow-hidden shadow-2xl border border-white/15"
    >
      {isOpen && (
        <div className="w-full h-full relative flex flex-col justify-between p-5 text-white bg-gradient-to-b from-slate-900 via-[#0F172A] to-black">
          {/* Top Progress Bars & Header */}
          <div className="z-20">
            <div className="grid grid-cols-6 gap-1.5 mb-3">
              {STORY_HIGHLIGHTS.map((hl, i) => (
                <div key={hl.id} className="h-1 rounded-full bg-white/25 overflow-hidden">
                  <div
                    key={`${hl.id}-${currentIdx}`}
                    className={`h-full bg-white ${
                      i < currentIdx
                        ? "w-full"
                        : i === currentIdx
                        ? "story-progress-active"
                        : "w-0"
                    }`}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/10 p-1 flex items-center justify-center border border-white/15">
                  <ZeliokMark className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold flex items-center gap-1">
                    <span>zeliok.ai</span>
                    <VerifiedBadge className="w-3.5 h-3.5 text-[#0095F6]" />
                    <span className="text-white/60 font-normal">• Highlight</span>
                  </p>
                  <p className="text-[11px] text-sky-300 font-mono">{item.title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm cursor-pointer"
                aria-label="Close highlight viewer"
              >
                <Icon name="x" className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Story Center Content */}
          <div className="z-10 my-auto space-y-4 pointer-events-none">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-emerald-300">
              <span>●</span>
              <span>{item.metric}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#0095F6]/20 border border-[#0095F6]/40 flex items-center justify-center text-sky-300">
              <Icon name={item.icon} className="w-6 h-6" />
            </div>
            <h1
              id="story-modal-title"
              className="text-2xl font-extrabold leading-tight tracking-tight"
            >
              {item.headline}
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">{item.detail}</p>
            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-xs font-mono text-sky-300">
              Delivery: {item.deliverable}
            </div>
          </div>

          {/* Tap Zones for Prev / Next */}
          <button
            type="button"
            onClick={prevStory}
            aria-label="Previous highlight"
            className="absolute inset-y-16 left-0 w-1/3 z-10 cursor-pointer bg-transparent border-0"
          />
          <button
            type="button"
            onClick={nextStory}
            aria-label="Next highlight"
            className="absolute inset-y-16 right-0 w-2/3 z-10 cursor-pointer bg-transparent border-0"
          />

          {/* Bottom Quick Reply CTA */}
          <div className="z-20 flex items-center gap-2 pt-3">
            <button
              type="button"
              onClick={() => {
                setStepOffset(0);
                onDeployOutcome(`${item.title}: ${item.headline}`);
              }}
              className="flex-1 py-2.5 px-4 rounded-full bg-white text-slate-950 font-semibold text-xs hover:bg-white/90 transition-all cursor-pointer"
            >
              Scope This Solution →
            </button>
            <Link
              href={item.href}
              onClick={handleClose}
              className="px-3.5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold"
            >
              Explore
            </Link>
            <button
              type="button"
              onClick={nextStory}
              className="px-3.5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer"
            >
              Next ›
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
