"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ADOPTION_LIFECYCLE, CURATED_OFFERINGS } from "@/data/website-data";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

const PLATFORMS = [
  {
    id: "openai",
    name: "OpenAI",
    category: "Enterprise Models & Assistants",
    description:
      "GPT-4o, o1 reasoning models, and custom GPT assistants configured for your enterprise workspaces with zero-data-retention compliance.",
    features: [
      "Custom Team Workspaces",
      "Centralized API Key Gateways",
      "Slack & Teams Integrations",
      "Data Privacy & Governance",
    ],
    badge: "Foundation Models",
  },
  {
    id: "anthropic",
    name: "Anthropic Claude",
    category: "Long-Context & Analytical AI",
    description:
      "Claude Sonnet and Haiku deployed for deep document analysis, technical code generation, and complex logical synthesis with 200k+ context windows.",
    features: [
      "200k Token Document Processing",
      "Claude for Work Configuration",
      "API Middleware Setup",
      "Artifacts Workflow Integration",
    ],
    badge: "High Reasoning",
  },
  {
    id: "n8n",
    name: "n8n Enterprise",
    category: "Self-Hosted Workflow Automation",
    description:
      "Self-hosted or cloud-managed n8n instances connecting 400+ applications with custom AI nodes, avoiding high per-task SaaS fees.",
    features: [
      "Self-Hosted VPC Deployment",
      "Custom Webhooks & Sub-workflows",
      "AI Agent Node Orchestration",
      "Unlimited Workflow Executions",
    ],
    badge: "Workflow Core",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    category: "Multimodal & Workspace AI",
    description:
      "Gemini Pro multimodal processing for analyzing video, audio, and large repository codebases integrated with Google Workspace.",
    features: [
      "1M+ Token Context Windows",
      "Google Workspace Integration",
      "Multimodal Video/Audio Triage",
      "GCP Vertex AI Architecture",
    ],
    badge: "Multimodal",
  },
  {
    id: "make",
    name: "Make.com & Zapier",
    category: "Rapid Application Integration",
    description:
      "Fast no-code/low-code integration between CRMs, billing systems, and communication channels with deterministic error fallbacks.",
    features: [
      "CRM & ERP Synchronizations",
      "Real-Time Webhook Routing",
      "Error Handling & Retries",
      "Low Maintenance Overhead",
    ],
    badge: "No-Code / Low-Code",
  },
];

export default function SolutionsPage() {
  const { openConsultation } = useModals();
  const [selectedPlatform, setSelectedPlatform] = useState<string>("openai");

  const currentPlatform =
    PLATFORMS.find((p) => p.id === selectedPlatform) || PLATFORMS[0];

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      {/* Hero Section */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          AI SOLUTIONS &amp; CONSULTING
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          We Make AI Work for Your Business.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          From third-party platform implementation to enterprise AI adoption, we help organizations turn emerging intelligence into operational reality.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("AI Solutions Consultation")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Get an AI Consultation
          </button>
          <button
            type="button"
            onClick={() => openConsultation("AI Readiness Assessment")}
            className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold cursor-pointer"
          >
            Request AI Readiness Audit
          </button>
          <Link
            href="/automation"
            className="px-5 py-2.5 rounded-xl border ig-border ig-primary text-xs font-semibold hover:border-[#0095F6]"
          >
            View Workflow Automations →
          </Link>
        </div>
      </section>

      {/* Primary Market Entry Curated Offerings */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CURATED_OFFERINGS.map((sol) => (
          <div
            key={sol.id}
            className="rounded-2xl border ig-border p-5 ig-elevated flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase">
                  {sol.tag}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded ig-surface ig-text-secondary">
                  {sol.timeframe}
                </span>
              </div>
              <h2 className="font-bold text-base">{sol.title}</h2>
              <p className="text-xs ig-text-secondary mt-1.5 leading-relaxed">
                {sol.description}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t ig-border flex items-center justify-between text-xs">
              <span className="font-mono ig-text-muted">{sol.priceEstimate}</span>
              <button
                type="button"
                onClick={() => openConsultation(sol.title)}
                className="font-semibold text-[#0095F6] hover:underline cursor-pointer"
              >
                Scope Deployment →
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Third-Party Platform Implementation */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase block">
          COMMERCIAL CAPABILITY
        </span>
        <h2 className="text-xl sm:text-2xl font-bold mt-1 tracking-tight">
          Third-Party AI Implementation &amp; Onboarding
        </h2>
        <p className="text-xs sm:text-sm ig-text-secondary mt-2 max-w-2xl leading-relaxed">
          Not every business needs to build models from scratch. Many of the highest-ROI operational wins come from configuring, integrating, and training your team on proven AI platforms.
        </p>

        {/* Platform Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-6 pb-1">
          {PLATFORMS.map((p) => (
            <button
              type="button"
              key={p.id}
              onClick={() => setSelectedPlatform(p.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedPlatform === p.id
                  ? "bg-[#0095F6] text-white"
                  : "ig-surface ig-text-secondary"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Selected Platform Box */}
        <div className="mt-4 p-5 sm:p-6 rounded-xl border ig-border ig-primary flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-lg">
            <span className="text-[10px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block">
              {currentPlatform.badge}
            </span>
            <h3 className="text-lg font-bold mt-1">
              {currentPlatform.name} — {currentPlatform.category}
            </h3>
            <p className="text-xs ig-text-secondary mt-2 leading-relaxed">
              {currentPlatform.description}
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {currentPlatform.features.map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-xs">
                  <Icon name="check" className="w-3.5 h-3.5 text-[#0095F6] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 text-left md:text-right">
            <button
              type="button"
              onClick={() => openConsultation(`Platform Setup: ${currentPlatform.name}`)}
              className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
            >
              Deploy {currentPlatform.name}
            </button>
            <span className="text-[10px] font-mono ig-text-muted block mt-2">
              Typical setup: 3 to 7 business days
            </span>
          </div>
        </div>
      </section>

      {/* 4 Pillars of AI Adoption Lifecycle */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <h2 className="text-xl font-bold tracking-tight mb-5">
          The Full Adoption Lifecycle{" "}
          <span className="ig-text-muted font-normal">
            · From idea to operational intelligence
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ADOPTION_LIFECYCLE.map((pillar) => (
            <div
              key={pillar.step}
              className="p-5 rounded-xl border ig-border ig-primary flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-lg font-bold text-[#0095F6]">
                  {pillar.step}
                </span>
                <h3 className="text-base font-bold mt-2">{pillar.title}</h3>
                <p className="text-xs ig-text-secondary mt-1.5 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t ig-border text-[11px] font-mono text-emerald-500">
                {pillar.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
