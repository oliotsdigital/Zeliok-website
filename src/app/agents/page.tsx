"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useModals } from "@/context/ModalContext";

const SWARM_STEPS = [
  {
    role: "User Request",
    agent: "Inbound Event",
    status: "Triggered",
    content:
      "Client asks: 'Reconcile invoice #9401 with Stripe payout and update QuickBooks.'",
  },
  {
    role: "Planner Agent",
    agent: "Strategy & Task Decomposition",
    status: "3 subtasks",
    content:
      "Subtask 1: Query Stripe API for payout ID. Subtask 2: Match line items. Subtask 3: Post adjustment to QuickBooks ledger.",
  },
  {
    role: "Integration Agent",
    agent: "Tool Execution & API Verification",
    status: "Stripe 200 OK",
    content:
      "Found Stripe Transfer `tr_9381k`. Payout matches invoice line items within $0.00 variance.",
  },
  {
    role: "Verification & Guardrail",
    agent: "Deterministic Safety Gate",
    status: "Approved",
    content:
      "Transaction under $10,000 threshold. Guardrails passed. Ledger updated in QuickBooks without human intervention.",
  },
];

export default function AgentsPage() {
  const { openConsultation } = useModals();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      {/* Header */}
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          AUTONOMOUS INTELLIGENCE
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          AI Agents That Act. Not Just Chat.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          We engineer goal-directed multi-agent systems that understand instructions, query enterprise databases, execute API tools, and operate under strict governance.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("AI Agent Swarm Architecture")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Design an Agent System
          </button>
          <Link
            href="/software"
            className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold"
          >
            Custom Software Engineering →
          </Link>
        </div>
      </section>

      {/* Hero Image Showcase */}
      <section className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden border ig-border">
        <Image
          src="/images/agents-hero.jpg"
          alt="ZELIOK Autonomous AI Agents Runtime"
          fill
          sizes="(max-width: 935px) 100vw, 935px"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end p-6 sm:p-8 text-white">
          <div>
            <span className="text-[10px] font-mono text-sky-300 uppercase tracking-widest block">
              ZELIOK AUTONOMOUS RUNTIME
            </span>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">
              Deterministic Guardrails. Sovereign Logic.
            </h2>
          </div>
        </div>
      </section>

      {/* Interactive Swarm Simulator */}
      <section id="simulator" className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b ig-border">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase tracking-wider block">
              LIVE INTERACTION SIMULATOR
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mt-0.5">
              How an Enterprise Multi-Agent Swarm Operates
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : 0))}
              disabled={activeStep === 0}
              className="px-3 py-1.5 rounded-lg ig-surface disabled:opacity-40 text-xs font-mono cursor-pointer"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveStep((prev) =>
                  prev < SWARM_STEPS.length - 1 ? prev + 1 : 0
                )
              }
              className="px-4 py-1.5 rounded-lg bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold font-mono cursor-pointer"
            >
              {activeStep === SWARM_STEPS.length - 1 ? "Replay Flow ↺" : "Next Step →"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          {SWARM_STEPS.map((step, idx) => {
            const isSelected = activeStep === idx;
            const isPassed = activeStep > idx;
            return (
              <button
                type="button"
                key={step.role}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#0095F6] bg-[#0095F6]/10"
                    : isPassed
                    ? "ig-border ig-primary opacity-85"
                    : "ig-border ig-primary opacity-55 hover:opacity-85"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <span className="ig-text-muted">0{idx + 1}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#0095F6]/15 text-[#0095F6]">
                    {step.status}
                  </span>
                </div>
                <div className="text-sm font-bold">{step.role}</div>
                <div className="text-[11px] ig-text-secondary mt-0.5">{step.agent}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 p-4 rounded-xl border ig-border ig-primary font-mono text-xs">
          <div className="flex items-center justify-between ig-text-muted pb-2 border-b ig-border text-[10px]">
            <span>ACTIVE STAGE: {SWARM_STEPS[activeStep].role.toUpperCase()}</span>
            <span className="text-emerald-500">STATE: SYNCHRONIZED</span>
          </div>
          <p className="mt-3 text-xs sm:text-sm leading-relaxed">
            {SWARM_STEPS[activeStep].content}
          </p>
        </div>
      </section>

      {/* Core Agent Capabilities */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Swarm Orchestration",
            badge: "MULTI-AGENT",
            desc: "Specialized subagents for planning, research, verification, and execution operating simultaneously without hallucination.",
            tech: "LangGraph, CrewAI, AutoGen",
          },
          {
            title: "Enterprise RAG & Memory",
            badge: "SEMANTIC SEARCH",
            desc: "Hybrid dense and sparse retrieval over your confidential company documents with verifiable citation grounding.",
            tech: "Qdrant, Milvus, pgvector",
          },
          {
            title: "Tool & Function Calling",
            badge: "REAL ACTIONS",
            desc: "Agents execute authorized actions: issuing SQL queries, updating Salesforce, sending Slack notifications, or generating PDFs.",
            tech: "Structured JSON, OpenAPI, REST",
          },
        ].map((cap) => (
          <div
            key={cap.title}
            className="rounded-2xl border ig-border p-5 ig-elevated flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
                {cap.badge}
              </span>
              <h3 className="text-base font-bold mt-1">{cap.title}</h3>
              <p className="text-xs ig-text-secondary mt-2 leading-relaxed">
                {cap.desc}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t ig-border text-[11px] font-mono ig-text-muted">
              Tech: {cap.tech}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
