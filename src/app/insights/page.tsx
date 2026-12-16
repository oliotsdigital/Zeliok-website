"use client";

import React, { useState } from "react";
import { INSIGHTS_ARTICLES } from "@/data/website-data";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

const TAGS = [
  "all",
  "AI & Automation",
  "Software Engineering",
  "Enterprise Solutions",
  "Digital Transformation",
  "Managed IT & Cloud",
];

export default function InsightsPage() {
  const { openConsultation } = useModals();
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const filteredArticles =
    selectedTag === "all"
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.tag === selectedTag);

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      {/* Header */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          KNOWLEDGE &amp; CASE STUDIES
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          Insights on Digital Transformation, AI Engineering &amp; Modern SaaS.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          Perspectives from ZELIOK&apos;s technology team on building intelligent business workflows, engineering scalable applications, and modernizing operations.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {TAGS.map((tag) => (
            <button
              type="button"
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedTag === tag
                  ? "bg-[#0095F6] text-white"
                  : "ig-surface ig-text-secondary"
              }`}
            >
              {tag === "all" ? "All Insights" : tag}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => openConsultation(`Insight Inquiry: ${article.title}`)}
            className={`group rounded-2xl p-6 border ig-elevated flex flex-col justify-between cursor-pointer hover:border-[#0095F6] transition-colors ${
              article.featured ? "border-[#0095F6]/45" : "ig-border"
            }`}
          >
            <div>
              <div className="flex items-center justify-between text-[11px] mb-2.5">
                <span className="font-mono font-semibold text-[#0095F6] uppercase">
                  {article.tag}
                </span>
                <span className="ig-text-muted">{article.readTime}</span>
              </div>
              <h2 className="text-lg font-bold tracking-tight leading-snug group-hover:text-[#0095F6] transition-colors">
                {article.title}
              </h2>
              <p className="text-xs ig-text-secondary mt-2.5 leading-relaxed">
                {article.summary}
              </p>
            </div>

            <div className="mt-5 pt-3.5 border-t ig-border flex items-center justify-between text-xs">
              <span className="ig-text-muted font-mono text-[11px]">{article.date}</span>
              <span className="text-[#0095F6] font-semibold flex items-center gap-1">
                <span>Discuss Topic</span>
                <Icon name="arrow-up-right" className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase block">
            TRANSFORM YOUR BUSINESS
          </span>
          <h2 className="text-lg sm:text-xl font-bold mt-0.5">
            Ready to turn these insights into real-world systems?
          </h2>
          <p className="text-xs ig-text-secondary mt-1">
            Schedule a scoping consultation with ZELIOK&apos;s technology team.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openConsultation("Insights Strategy Call")}
          className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold shrink-0 cursor-pointer"
        >
          Get a Consultation →
        </button>
      </section>
    </main>
  );
}
