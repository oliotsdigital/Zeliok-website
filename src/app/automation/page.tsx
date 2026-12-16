"use client";

import React from "react";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

const USE_CASES = [
  {
    challenge: "Automate Customer Inquiries",
    solution: "AI Customer Support Agent",
    impact: "70% first-contact resolution with sub-10 second responses",
    badge: "CUSTOMER SUCCESS",
  },
  {
    challenge: "Process Incoming Invoices & Receipts",
    solution: "Intelligent Document Processing (IDP)",
    impact: "99.4% accuracy across PDFs, scans, and messy spreadsheets",
    badge: "FINANCE & OPS",
  },
  {
    challenge: "Inbound Lead Qualification & Triage",
    solution: "AI Lead Enrichment & Routing Workflow",
    impact: "Instant qualification and instant calendar booking into CRM",
    badge: "GROWTH & REVENUE",
  },
  {
    challenge: "Weekly Executive & Operational Reports",
    solution: "Automated Multi-Source AI Synthesis",
    impact: "Extracts insights from Stripe, Google Analytics & SQL into Slack",
    badge: "EXECUTIVE INTEL",
  },
  {
    challenge: "Repetitive Client Inquiries & Email Triage",
    solution: "Intelligent Email Automation & Draft Generation",
    impact: "Drafts hyper-personalized responses ready for 1-click human approval",
    badge: "COMMUNICATIONS",
  },
  {
    challenge: "Tool Silos & Manual Data Copy-Paste",
    solution: "Cross-Platform API & n8n Synchronization",
    impact: "Real-time bidirectional synchronization between ERP, CRM & databases",
    badge: "INFRASTRUCTURE",
  },
];

export default function AutomationPage() {
  const { openConsultation } = useModals();

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          INTELLIGENT WORKFLOWS
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          Eliminate Operational Friction.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          We transform repetitive, time-consuming business processes into resilient, self-healing automated workflows that run quietly 24/7.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("Workflow Automation Audit")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Request Automation Audit
          </button>
          <button
            type="button"
            onClick={() => openConsultation("n8n Enterprise Setup")}
            className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold cursor-pointer"
          >
            Deploy n8n / Make Hub
          </button>
        </div>
      </section>

      {/* Pipeline Steps */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold text-[#0095F6] uppercase block">
          HOW IT WORKS
        </span>
        <h2 className="text-lg sm:text-xl font-bold mt-1 mb-5">
          Event-Driven Architecture with Human-in-the-Loop
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              step: "01",
              label: "Event Ingestion",
              desc: "Webhooks, emails, DB triggers, or scheduled cron listeners capture events instantly.",
            },
            {
              step: "02",
              label: "AI Processing",
              desc: "LLMs extract structured data, classify intent, and validate schemas.",
            },
            {
              step: "03",
              label: "Human Gate",
              desc: "High-stakes transactions trigger Slack/Teams approval prompts with 1-click actions.",
            },
            {
              step: "04",
              label: "System Execution",
              desc: "Updates databases, sends notifications, registers ledgers, and logs audit traces.",
            },
          ].map((st) => (
            <div key={st.step} className="p-4 rounded-xl border ig-border ig-primary">
              <span className="font-mono text-base font-bold text-[#0095F6]">
                {st.step}
              </span>
              <h3 className="text-sm font-bold mt-1.5">{st.label}</h3>
              <p className="text-xs ig-text-secondary mt-1 leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Proven Automations Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {USE_CASES.map((uc) => (
          <div
            key={uc.challenge}
            className="rounded-2xl border ig-border p-5 ig-elevated flex flex-col justify-between hover:border-[#0095F6] transition-colors"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
                {uc.badge}
              </span>
              <h3 className="text-base font-bold mt-1">{uc.challenge}</h3>
              <div className="mt-3 p-3 rounded-xl ig-primary border ig-border text-xs">
                <span className="ig-text-muted block text-[10px] font-mono uppercase">
                  Solution
                </span>
                <span className="font-semibold">{uc.solution}</span>
              </div>
              <p className="text-xs ig-text-secondary mt-3 leading-relaxed">
                {uc.impact}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t ig-border">
              <button
                type="button"
                onClick={() => openConsultation(`Workflow: ${uc.challenge}`)}
                className="text-xs font-semibold text-[#0095F6] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Configure this workflow</span>
                <Icon name="chevron-right" className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
