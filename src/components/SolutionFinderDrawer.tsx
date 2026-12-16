"use client";

import React, { useState } from "react";
import { Icon } from "./icons";
import { useNativeDialog } from "@/hooks/useNativeDialog";

interface SolutionFinderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSolution: (solutionName: string) => void;
}

const SOLUTIONS_MAP: Record<
  string,
  {
    title: string;
    category: string;
    summary: string;
    stack: string[];
    timeline: string;
    roiImpact: string;
  }
> = {
  agents: {
    title: "Autonomous Multi-Agent Architecture",
    category: "AI AGENTS & SWARMS",
    summary:
      "An autonomous multi-agent swarm connected to your internal tools via structured function calling and RAG semantic search.",
    stack: ["Claude Sonnet", "LlamaIndex", "Qdrant Vector DB", "PostgreSQL"],
    timeline: "3 to 4 Weeks",
    roiImpact: "Reduces manual triage and repetitive execution by up to 85%",
  },
  automation: {
    title: "Intelligent Workflow Orchestration Hub",
    category: "PROCESS AUTOMATION",
    summary:
      "Event-driven self-healing automation pipelines with intelligent document parsing and cross-system CRM/ERP synchronization.",
    stack: ["n8n Enterprise", "Documind OCR", "FastAPI", "Webhooks"],
    timeline: "1 to 2 Weeks",
    roiImpact: "Cuts invoice processing time from 48 hours to under 30 seconds",
  },
  platform: {
    title: "Enterprise AI Platform Rollout & Onboarding",
    category: "PLATFORM SETUP",
    summary:
      "Turnkey setup of OpenAI Enterprise / Claude workspaces with role-based access, prompt engineering guidelines, and team training.",
    stack: ["OpenAI Workspace", "Anthropic Claude", "Slack Integration", "Notion AI"],
    timeline: "3 to 5 Days",
    roiImpact: "Empowers 100% of employees with verified corporate AI safely",
  },
  saas: {
    title: "Custom AI SaaS & Web Application",
    category: "CUSTOM SOFTWARE",
    summary:
      "Full-stack proprietary software engineering tailored to your operational intellectual property, featuring custom vector databases and real-time APIs.",
    stack: ["Next.js 16", "TypeScript", "FastAPI", "pgvector", "AWS/Docker"],
    timeline: "4 to 8 Weeks",
    roiImpact: "Transforms cost-center operations into defensible SaaS equity",
  },
  infrastructure: {
    title: "Private VPC / On-Premise LLM Infrastructure",
    category: "CLOUD & SECURITY",
    summary:
      "Isolated GPU inference clusters running open-source models with zero external internet telemetry and SOC-2 data governance.",
    stack: ["vLLM", "Llama 3.3", "DeepSeek", "Kubernetes", "Private VPC"],
    timeline: "2 to 3 Weeks",
    roiImpact: "100% data sovereignty and 60% lower inference costs at scale",
  },
};

export function SolutionFinderDrawer({
  isOpen,
  onClose,
  onSelectSolution,
}: SolutionFinderDrawerProps) {
  const dialogRef = useNativeDialog(isOpen, onClose);
  const [challenge, setChallenge] = useState("agents");
  const [industry, setIndustry] = useState("tech");

  const currentSolution = SOLUTIONS_MAP[challenge];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="finder-dialog-title"
      className="w-full max-w-2xl rounded-2xl border ig-border shadow-2xl overflow-hidden ig-elevated ig-text-primary"
    >
      <div className="max-h-[88dvh] overflow-y-auto no-scrollbar p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg ig-surface cursor-pointer"
          aria-label="Close solution architect"
        >
          <Icon name="x" className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="pr-10">
          <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block">
            INTERACTIVE SOLUTION ARCHITECT
          </span>
          <h1 id="finder-dialog-title" className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
            Find the right AI architecture.
          </h1>
          <p className="text-xs ig-text-secondary mt-1">
            Select your operational goal and industry to inspect the recommended ZELIOK engineering blueprint.
          </p>
        </div>

        {/* Step 1: Challenge selector */}
        <div className="mt-6">
          <span className="text-[11px] font-semibold ig-text-muted uppercase tracking-wider block mb-2">
            1. What is your primary objective?
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              { id: "agents", label: "Autonomous AI Agents", desc: "Multi-agent tool calling & RAG" },
              { id: "automation", label: "Workflow Automation", desc: "Process invoices & sync tools" },
              { id: "platform", label: "Deploy Existing Tools", desc: "Roll out OpenAI/Claude/n8n" },
              { id: "saas", label: "Build Custom AI App", desc: "Proprietary software or SaaS" },
              { id: "infrastructure", label: "Private Host Models", desc: "Zero data leakage on VPC" },
            ].map((opt) => (
              <button
                type="button"
                key={opt.id}
                onClick={() => setChallenge(opt.id)}
                className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                  challenge === opt.id
                    ? "bg-[#0095F6]/12 border-[#0095F6] shadow-xs"
                    : "ig-surface ig-border"
                }`}
              >
                <div className={`text-xs font-semibold ${challenge === opt.id ? "text-[#0095F6]" : ""}`}>
                  {opt.label}
                </div>
                <div className="text-[11px] ig-text-muted mt-0.5">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Industry selector */}
        <div className="mt-5">
          <span className="text-[11px] font-semibold ig-text-muted uppercase tracking-wider block mb-2">
            2. Select your industry domain
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "tech", label: "Tech & SaaS" },
              { id: "health", label: "Healthcare & Med" },
              { id: "finance", label: "Finance & Accounting" },
              { id: "legal", label: "Legal & Professional" },
              { id: "ecommerce", label: "E-Commerce & Retail" },
            ].map((ind) => (
              <button
                type="button"
                key={ind.id}
                onClick={() => setIndustry(ind.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                  industry === ind.id
                    ? "bg-[#0095F6] text-white border-[#0095F6]"
                    : "ig-surface ig-border ig-text-secondary"
                }`}
              >
                {ind.label}
              </button>
            ))}
          </div>
        </div>

        {/* Blueprint Recommendation Box */}
        <div className="mt-6 p-5 rounded-2xl border ig-border ig-primary">
          <span className="text-[10px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block">
            {currentSolution.category}
          </span>
          <h2 className="text-lg font-bold mt-0.5">{currentSolution.title}</h2>
          <p className="text-xs ig-text-secondary mt-1.5 leading-relaxed">
            {currentSolution.summary}
          </p>

          <div className="mt-3.5 pt-3 border-t ig-border grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="ig-text-muted text-[10px] uppercase font-semibold block">
                Recommended Stack
              </span>
              <div className="flex flex-wrap gap-1 mt-1">
                {currentSolution.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded ig-surface text-[10px] font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="ig-text-muted text-[10px] uppercase font-semibold block">
                Delivery Velocity
              </span>
              <span className="font-semibold text-emerald-500 font-mono mt-1 block">
                {currentSolution.timeline}
              </span>
            </div>
          </div>

          <div className="mt-3 p-2.5 rounded-xl ig-surface flex items-center gap-2 text-xs">
            <Icon name="zap" className="w-4 h-4 text-[#0095F6] shrink-0" />
            <span className="text-[11px] font-medium">{currentSolution.roiImpact}</span>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <span className="text-xs ig-text-secondary">
            Ready to review technical requirements?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectSolution(currentSolution.title);
            }}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold rounded-xl transition-all cursor-pointer"
          >
            Scope This Architecture →
          </button>
        </div>
      </div>
    </dialog>
  );
}
