"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon, VerifiedBadge, ZeliokMark } from "./icons";
import { submitEnquiryToGoogleSheet } from "@/lib/enquiries";
import { CONTACT_INFO } from "@/data/website-data";

interface ConsultationModalProps {
  isOpen: boolean;
  prefilledTopic?: string;
  onClose: () => void;
  onSubmitted?: () => void;
}

interface ChatMessage {
  id: string;
  sender: "zeliok" | "user";
  text: string;
  time: string;
}

const QUICK_TOPICS = [
  "Autonomous AI Agents",
  "Workflow Automation (n8n)",
  "Custom SaaS MVP",
  "Zelioverse Suite",
  "CRM / ERP Integration",
];

function getNowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function ConsultationModal({
  isOpen,
  prefilledTopic = "",
  onClose,
  onSubmitted,
}: ConsultationModalProps) {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome-1",
      sender: "zeliok",
      text: "Hey 👋 Welcome to ZELIOK. Tell us what you want to automate, build, or integrate — an architect will review and respond within 24 hours.",
      time: "Now",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const threadEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeTopic = selectedTopic ?? (prefilledTopic || "General AI Advisory");

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", handleKey);
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, submitted, isOpen]);

  if (!isOpen) return null;

  const appendUserMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = getNowLabel();
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: trimmed, time: now },
      {
        id: `z-${Date.now() + 1}`,
        sender: "zeliok",
        text: "Got it — noted for our solutions architect. Drop your name & work email below so we can send your architecture scope.",
        time: now,
      },
    ]);
  };

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    appendUserMessage(draft);
    setDraft("");
  };

  const handleTopicChip = (topic: string) => {
    setSelectedTopic(topic);
    appendUserMessage(`Interested in: ${topic}`);
  };

  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    setIsSubmitting(true);

    const userNotes = messages
      .filter((m) => m.sender === "user")
      .map((m) => m.text)
      .join(" | ");

    const result = await submitEnquiryToGoogleSheet({
      source: "Messages Chat",
      name,
      email,
      company,
      topic: activeTopic,
      message: userNotes || `Direct chat inquiry for ${activeTopic}`,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || "Unable to send inquiry. Please try again.");
      return;
    }

    const now = getNowLabel();
    setSubmitted(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `z-confirm-${Date.now()}`,
        sender: "zeliok",
        text: `Confirmed, ${name || "friend"}! Your inquiry for "${activeTopic}" is logged. We'll reply to ${email} within 24 business hours.`,
        time: now,
      },
    ]);
    onSubmitted?.();
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError(null);
    setName("");
    setEmail("");
    setCompany("");
    setSelectedTopic(null);
    setMessages([
      {
        id: "welcome-reset",
        sender: "zeliok",
        text: "Hey 👋 Tell us what you want to automate, build, or integrate — an architect will review and respond within 24 hours.",
        time: getNowLabel(),
      },
    ]);
  };

  return (
    <section
      role="dialog"
      aria-label="Direct Message with ZELIOK Architects"
      className="fixed inset-0 md:inset-auto md:bottom-5 md:right-6 z-50 w-full h-[100dvh] md:w-[395px] md:h-[580px] md:max-h-[82dvh] flex flex-col ig-elevated ig-text-primary md:rounded-2xl md:border ig-border shadow-2xl overflow-hidden"
    >
      {/* Chat Window Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b ig-border ig-primary shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="md:hidden p-1.5 -ml-1 rounded-lg ig-surface cursor-pointer"
            aria-label="Back"
          >
            <Icon name="chevron-left" className="w-5 h-5" />
          </button>

          <div className="relative w-9 h-9 rounded-full story-ring-zeliok p-[2px] shrink-0">
            <div className="relative w-full h-full rounded-full overflow-hidden ig-primary">
              <Image
                src="/images/specialist.jpg"
                alt="ZELIOK Architect"
                fill
                sizes="36px"
                className="object-cover object-top"
              />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[var(--bg-primary)]" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-bold text-sm truncate">ZELIOK Architects</span>
              <VerifiedBadge className="w-3.5 h-3.5 text-[#0095F6] shrink-0" />
            </div>
            <p className="text-[11px] ig-text-muted truncate">
              Active now · Replies &lt; 24 hrs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href="/contact"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg ig-surface text-[11px] font-semibold hover:text-[#0095F6]"
            title="Open full project scoping form"
          >
            Full Form
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg ig-surface cursor-pointer"
            aria-label="Close messages chat"
          >
            <Icon name="x" className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Active Topic Pill & Direct Reach */}
      <div className="px-4 py-2 border-b ig-border ig-elevated flex items-center justify-between gap-2 text-[11px] shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="ig-text-muted font-mono uppercase shrink-0">Scope:</span>
          <span className="font-semibold text-[#0095F6] truncate">{activeTopic}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${CONTACT_INFO.phones[0].replace(/[^+\d]/g, "")}`}
            className="ig-text-secondary hover:text-[#0095F6] inline-flex items-center gap-1"
            title={CONTACT_INFO.phones.join(" | ")}
          >
            <Icon name="phone" className="w-3 h-3" />
            <span className="hidden sm:inline">{CONTACT_INFO.phones[0]}</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="ig-text-secondary hover:text-[#0095F6] inline-flex items-center"
            title={CONTACT_INFO.email}
            aria-label={`Email ${CONTACT_INFO.email}`}
          >
            <Icon name="mail" className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Scrollable Chat Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.sender === "zeliok" && (
              <div className="w-6 h-6 rounded-full ig-primary border ig-border flex items-center justify-center p-1 shrink-0">
                <ZeliokMark className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                msg.sender === "user"
                  ? "bg-[#0095F6] text-white rounded-br-sm"
                  : "ig-surface ig-text-primary rounded-bl-sm"
              }`}
            >
              <p>{msg.text}</p>
              <span
                className={`block text-[9px] mt-1 ${
                  msg.sender === "user" ? "text-white/75 text-right" : "ig-text-muted"
                }`}
              >
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {/* Quick Topic Chips */}
        {!submitted && (
          <div className="flex flex-wrap gap-1.5 pt-1 pl-8">
            {QUICK_TOPICS.map((topic) => (
              <button
                type="button"
                key={topic}
                onClick={() => handleTopicChip(topic)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                  activeTopic === topic
                    ? "bg-[#0095F6]/15 border-[#0095F6] text-[#0095F6]"
                    : "ig-primary ig-border ig-text-secondary hover:border-[#0095F6]"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        )}

        {/* Inline Contact Card inside Chat */}
        {!submitted ? (
          <form
            onSubmit={handleSubmitContact}
            className="mt-2 p-3.5 rounded-2xl border ig-border ig-primary space-y-2.5"
          >
            <div className="text-[11px] font-mono font-bold text-[#0095F6] uppercase">
              Send Your Contact for Scope Reply
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="Your Name"
                className="w-full px-3 py-2 rounded-xl border ig-border ig-elevated text-xs focus:outline-none focus:border-[#0095F6]"
              />
              <input
                type="email"
                required
                placeholder="Work Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Work Email"
                className="w-full px-3 py-2 rounded-xl border ig-border ig-elevated text-xs focus:outline-none focus:border-[#0095F6]"
              />
            </div>
            <input
              type="text"
              placeholder="Company / Org (optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              aria-label="Company or Organization"
              className="w-full px-3 py-2 rounded-xl border ig-border ig-elevated text-xs focus:outline-none focus:border-[#0095F6]"
            />
            {submitError && (
              <p role="alert" className="text-[11px] text-rose-500 font-medium leading-snug">
                {submitError}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {isSubmitting ? "Sending to ZELIOK..." : "Send Scope & Request Reply →"}
            </button>
          </form>
        ) : (
          <div className="p-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-between gap-2 text-xs">
            <span className="text-emerald-500 font-semibold">
              ✓ Sent to ZELIOK Architects
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="text-[11px] font-semibold text-[#0095F6] hover:underline cursor-pointer"
            >
              New message
            </button>
          </div>
        )}

        <div ref={threadEndRef} />
      </div>

      {/* Chat Composer Input Bar */}
      <form
        onSubmit={handleSendDraft}
        className="p-3 border-t ig-border ig-primary flex items-center gap-2 shrink-0"
      >
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Message ZELIOK..."
          aria-label="Write a message to ZELIOK"
          className="flex-1 px-3.5 py-2 rounded-full border ig-border ig-elevated text-xs sm:text-sm focus:outline-none focus:border-[#0095F6]"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="px-3.5 py-2 rounded-full bg-[#0095F6] hover:bg-[#1877F2] disabled:opacity-40 text-white text-xs font-semibold transition-all cursor-pointer shrink-0"
          aria-label="Send message"
        >
          Send
        </button>
      </form>
    </section>
  );
}
