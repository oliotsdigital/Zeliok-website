"use client";

import React from "react";
import Image from "next/image";
import { useModals } from "@/context/ModalContext";
import { CONTACT_INFO } from "@/data/website-data";
import { Icon } from "@/components/icons";

const BRAND_PILLARS = [
  {
    letter: "Z",
    word: "Zero-to-One",
    desc: "Taking concepts from whiteboard friction to fully deployed, operational technology systems.",
  },
  {
    letter: "E",
    word: "Ecosystem",
    desc: "Designing an integrated ecosystem to help businesses move from traditional operations to intelligent environments.",
  },
  {
    letter: "L",
    word: "Logic",
    desc: "Architecting structured, deterministic, and scalable software pipelines with bulletproof reliability.",
  },
  {
    letter: "I",
    word: "Intelligence",
    desc: "Operationalizing modern artificial intelligence into products, workflows, and automated decision-making.",
  },
  {
    letter: "OK",
    word: "Operational Knowledge",
    desc: "Capturing enterprise tribal knowledge and converting it into automated, scalable digital assets.",
  },
];

export default function AboutPage() {
  const { openConsultation } = useModals();

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      {/* Hero */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          OUR MISSION &amp; PHILOSOPHY
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          From Zero to Intelligent.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          ZELIOK is an India-headquartered, global-first AI and software infrastructure company helping businesses transform the way they operate, automate, and scale.
        </p>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => openConsultation("About Zeliok Inquiry")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Partner With Us →
          </button>
        </div>
      </section>

      {/* What ZELIOK Stands For */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase block">
          THE IDENTITY
        </span>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
          What ZELIOK Stands For
        </h2>
        <p className="text-xs sm:text-sm ig-text-secondary mt-2 max-w-xl leading-relaxed">
          More than a software agency. An integrated ecosystem engineered to move companies from traditional, fragmented operations to intelligent environments.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-6">
          {BRAND_PILLARS.map((p) => (
            <div key={p.letter} className="p-4 rounded-xl border ig-border ig-primary">
              <span className="text-2xl font-bold font-mono text-[#0095F6]">
                {p.letter}
              </span>
              <h3 className="text-sm font-bold mt-2">{p.word}</h3>
              <p className="text-xs ig-text-secondary mt-1.5 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision, Mission, Philosophy */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            label: "OUR VISION",
            title: "Global Operational Intelligence",
            desc: "To build a globally recognized ecosystem of intelligent technologies, AI-powered services, and software infrastructure that enables organizations to operate smarter, innovate faster, and scale without complexity.",
          },
          {
            label: "OUR MISSION",
            title: "Practical Technology Access",
            desc: "To make advanced technology accessible, practical, and operational for businesses of every size by combining AI engineering, automation, and software innovation into solutions that create measurable value.",
          },
          {
            label: "OUR PHILOSOPHY",
            title: "Bridging the AI Divide",
            desc: "Software shouldn't just respond to commands. It must understand business context, connect information, automate complex decisions, and continuously learn how work gets done.",
          },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border ig-border p-5 ig-elevated">
            <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
              {card.label}
            </span>
            <h3 className="text-base font-bold mt-1">{card.title}</h3>
            <p className="text-xs ig-text-secondary mt-2.5 leading-relaxed">
              {card.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Specialist Team Preview */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shrink-0 story-ring-zeliok p-[3px]">
          <div className="relative w-full h-full rounded-full overflow-hidden">
            <Image
              src="/images/specialist.jpg"
              alt="ZELIOK AI Solutions Specialist"
              fill
              sizes="(max-width: 640px) 128px, 160px"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div>
          <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase tracking-wider block">
            HUMAN EXPERTISE + INTELLIGENT SYSTEMS
          </span>
          <h2 className="text-xl sm:text-2xl font-bold mt-1">
            We don&apos;t believe businesses should figure out AI alone.
          </h2>
          <p className="text-xs sm:text-sm ig-text-secondary mt-2 leading-relaxed">
            Our multidisciplinary engineering and consulting teams guide you at every step: evaluating models, auditing security, building custom agents, and training your team for long-term independence.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openConsultation("1-on-1 Specialist Advisory")}
              className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
            >
              Meet With an Architect →
            </button>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ig-surface text-xs font-semibold hover:text-[#0095F6]"
            >
              <Icon name="mail" className="w-3.5 h-3.5 text-[#0095F6]" />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <a
              href={`tel:${CONTACT_INFO.phones[0].replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ig-surface text-xs font-semibold hover:text-[#0095F6]"
            >
              <Icon name="phone" className="w-3.5 h-3.5 text-[#0095F6]" />
              <span>{CONTACT_INFO.phones[0]}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
