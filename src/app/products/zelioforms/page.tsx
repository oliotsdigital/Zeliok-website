"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useModals } from "@/context/ModalContext";

const LOGIC_TREE = [
  {
    question: "What is your primary transformation objective?",
    options: [
      "Automate manual workflows",
      "Deploy autonomous AI agents",
      "Custom SaaS engineering",
    ],
    action: "Triggers intent classification & assigns technical architect",
  },
  {
    question: "What is your target timeline?",
    options: [
      "Urgent (< 3 weeks)",
      "Normal (1-2 months)",
      "Exploratory / Discovery",
    ],
    action: "Calculates sprint allocation and schedules instant booking slot",
  },
  {
    question: "Which integrations do you require?",
    options: [
      "Salesforce / HubSpot CRM",
      "Custom PostgreSQL / Vector DB",
      "ERP / QuickBooks",
    ],
    action: "Pushes structured payload into n8n and notifies Slack war room",
  },
];

export default function ZelioFormsPage() {
  const { openConsultation } = useModals();
  const [activeLogicStep, setActiveLogicStep] = useState(0);

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs ig-text-secondary">
        <Link href="/products" className="hover:text-[#0095F6] transition-colors">
          Zelioverse Suite
        </Link>
        <span>/</span>
        <span className="text-[#0095F6] font-semibold">ZelioForms</span>
      </nav>

      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase tracking-wider block mb-1.5">
          ZELIOVERSE PLATFORM ENGINE · CONVERSATIONAL FORMS
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
          ZelioForms — Forms that adapt, reason, and think.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          Move beyond static field inputs into intelligent conversational flows. Questions branch dynamically based on responder sentiment and data, instantly triggering automated backend workflows.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("ZelioForms Beta Access")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Request ZelioForms Access →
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
              ADAPTIVE BRANCHING ENGINE
            </span>
            <h2 className="text-lg font-bold mt-0.5">Dynamic Question Flow</h2>
          </div>
          <span className="text-xs font-mono ig-text-muted">
            Step {activeLogicStep + 1} of {LOGIC_TREE.length}
          </span>
        </div>

        <div className="mt-6">
          <h3 className="text-base font-bold mb-4">
            {LOGIC_TREE[activeLogicStep].question}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {LOGIC_TREE[activeLogicStep].options.map((opt, i) => (
              <button
                type="button"
                key={opt}
                onClick={() => setActiveLogicStep((prev) => (prev + 1) % LOGIC_TREE.length)}
                className="p-4 rounded-xl border ig-border ig-primary hover:border-[#0095F6] text-left text-xs font-medium transition-colors cursor-pointer"
              >
                <span className="text-[#0095F6] font-mono text-[10px] block mb-1">
                  Option {i + 1}
                </span>
                {opt}
              </button>
            ))}
          </div>

          <div className="mt-5 p-3.5 rounded-xl ig-surface border ig-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="text-[#0095F6] font-mono font-semibold">Backend Trigger:</span>
            <span className="ig-text-secondary">{LOGIC_TREE[activeLogicStep].action}</span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "AI-Generated Dynamic Fields",
            desc: "Form fields adapt on the fly based on answers, eliminating unnecessary inputs and boosting completion rates by up to 64%.",
          },
          {
            title: "Instant Webhook & CRM Sync",
            desc: "Pipe responses in real-time to Salesforce, HubSpot, n8n, Slack, or custom PostgreSQL databases with zero latency.",
          },
          {
            title: "Drop-off & Sentiment Analytics",
            desc: "Identify exactly where users hesitate, calculate sentiment scores on text responses, and auto-flag high-value enterprise leads.",
          },
        ].map((f) => (
          <div key={f.title} className="p-5 rounded-2xl border ig-border ig-elevated">
            <h3 className="text-sm font-bold">{f.title}</h3>
            <p className="text-xs ig-text-secondary mt-2 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
