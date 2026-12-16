"use client";

import React from "react";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";

const ENGINEERING_TIERS = [
  {
    title: "AI-Powered SaaS Products",
    badge: "MULTI-TENANT SAAS",
    desc: "Turn your operational domain knowledge into a recurring SaaS revenue engine with multi-tenancy, Stripe billing, auth, and automated onboarding.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL"],
  },
  {
    title: "Custom LLM & RAG Applications",
    badge: "ENTERPRISE RETRIEVAL",
    desc: "Bespoke internal knowledge platforms and document intelligence applications with strict role-based access control and encrypted vector storage.",
    stack: ["Python / FastAPI", "LlamaIndex", "pgvector", "Docker", "Qdrant"],
  },
  {
    title: "Digital Infrastructure & Cloud",
    badge: "DEVOPS & SCALING",
    desc: "Resilient backend APIs, microservices, containerization, and automated CI/CD pipelines deployed to AWS, GCP, or private clouds.",
    stack: ["Kubernetes", "Docker", "GitHub Actions", "Terraform", "AWS"],
  },
  {
    title: "Modern UI/UX & Design Systems",
    badge: "PRODUCT DESIGN",
    desc: "Pixel-perfect, accessible, and ultra-fast user interfaces designed with responsive ergonomics and crisp micro-interactions.",
    stack: ["Figma", "Design Tokens", "React 19", "Tailwind CSS"],
  },
];

export default function SoftwarePage() {
  const { openConsultation } = useModals();

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          SOFTWARE &amp; DIGITAL INFRASTRUCTURE
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          Engineered for Intelligence. Built to Scale.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          AI is only as powerful as the software engineering supporting it. We build robust, scalable applications with zero technical debt and 100% intellectual property transfer.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openConsultation("Custom Software Architecture")}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
          >
            Start Software Project
          </button>
          <button
            type="button"
            onClick={() => openConsultation("MVP Development Kickoff")}
            className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold cursor-pointer"
          >
            Scope an MVP (4-8 Weeks)
          </button>
        </div>
      </section>

      <section className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden border ig-border">
        <Image
          src="/images/custom-saas.jpg"
          alt="ZELIOK Full-Stack SaaS Engineering"
          fill
          sizes="(max-width: 935px) 100vw, 935px"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end p-6 sm:p-8 text-white">
          <div>
            <span className="text-[10px] font-mono text-sky-300 uppercase tracking-widest block">
              FULL-STACK DIGITAL INFRASTRUCTURE
            </span>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">
              Zero Technical Debt. 100% Client IP Ownership.
            </h2>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ENGINEERING_TIERS.map((tier) => (
          <div
            key={tier.title}
            className="rounded-2xl border ig-border p-6 ig-elevated flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
                {tier.badge}
              </span>
              <h3 className="text-lg font-bold mt-1">{tier.title}</h3>
              <p className="text-xs sm:text-sm ig-text-secondary mt-2 leading-relaxed">
                {tier.desc}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t ig-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {tier.stack.map((st) => (
                  <span
                    key={st}
                    className="px-2 py-0.5 rounded ig-surface text-[10px] font-mono"
                  >
                    {st}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => openConsultation(`Software Tier: ${tier.title}`)}
                className="text-xs font-semibold text-[#0095F6] hover:underline flex items-center gap-0.5 cursor-pointer shrink-0"
              >
                <span>Discuss</span>
                <Icon name="chevron-right" className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border ig-border p-6 ig-elevated grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div>
          <div className="text-2xl font-bold text-[#0095F6]">100%</div>
          <div className="text-xs font-bold mt-1">IP &amp; Code Transfer</div>
          <div className="text-[11px] ig-text-secondary mt-1">
            You own all repositories, assets, and design files upon handover.
          </div>
        </div>
        <div>
          <div className="text-2xl font-bold text-emerald-500">SOC-2</div>
          <div className="text-xs font-bold mt-1">Aligned Security</div>
          <div className="text-[11px] ig-text-secondary mt-1">
            Encrypted databases, secret managers, and isolated private VPCs.
          </div>
        </div>
        <div>
          <div className="text-2xl font-bold text-[#0095F6]">4–8 Wks</div>
          <div className="text-xs font-bold mt-1">Rapid MVP Velocity</div>
          <div className="text-[11px] ig-text-secondary mt-1">
            Tested production deployments delivered on strict sprint schedules.
          </div>
        </div>
      </section>
    </main>
  );
}
