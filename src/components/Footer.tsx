"use client";

import React from "react";
import Link from "next/link";
import { CONTACT_INFO, QUICK_LINKS } from "@/data/website-data";
import { useModals } from "@/context/ModalContext";
import { ZeliokLogo } from "./icons";

export function Footer() {
  const { openConsultation } = useModals();

  return (
    <footer className="border-t ig-border ig-elevated ig-text-secondary text-[11px] pt-10 pb-20 md:pb-12 mt-12">
      <div className="max-w-[935px] mx-auto px-4 sm:px-6">
        {/* Quick Links */}
        <div className="mb-7 pb-7 border-b ig-border">
          <h4 className="text-xs font-semibold ig-text-primary tracking-tight mb-3">
            Quick Links
          </h4>
          <div className="flex flex-wrap gap-2">
            {QUICK_LINKS.map((link) => (
              <button
                type="button"
                key={link}
                onClick={() => openConsultation(link)}
                className="px-3 py-1.5 rounded-full ig-surface border ig-border text-[11px] font-medium transition-all cursor-pointer"
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Multi-Column Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 pb-7 border-b ig-border text-xs">
          <div>
            <h5 className="font-semibold ig-text-primary mb-2.5">Flagship Pillars</h5>
            <ul className="space-y-1.5">
              <li>
                <Link href="/services#ai-automation" className="hover:text-[#0095F6] hover:underline">
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link href="/services#software" className="hover:text-[#0095F6] hover:underline">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/services#enterprise" className="hover:text-[#0095F6] hover:underline">
                  Enterprise Solutions
                </Link>
              </li>
              <li>
                <Link href="/agents" className="hover:text-[#0095F6] hover:underline">
                  Autonomous Agents
                </Link>
              </li>
              <li>
                <Link href="/software" className="hover:text-[#0095F6] hover:underline">
                  Custom SaaS Platforms
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold ig-text-primary mb-2.5">Services Portfolio</h5>
            <ul className="space-y-1.5">
              <li>
                <Link href="/services#consulting" className="hover:text-[#0095F6] hover:underline">
                  IT Consulting &amp; Advisory
                </Link>
              </li>
              <li>
                <Link href="/services#consulting" className="hover:text-[#0095F6] hover:underline">
                  Digital Transformation
                </Link>
              </li>
              <li>
                <Link href="/services#growth" className="hover:text-[#0095F6] hover:underline">
                  Digital Marketing &amp; SEO
                </Link>
              </li>
              <li>
                <Link href="/services#managed-it" className="hover:text-[#0095F6] hover:underline">
                  Managed IT &amp; Cloud
                </Link>
              </li>
              <li>
                <Link href="/automation" className="hover:text-[#0095F6] hover:underline">
                  Workflow Automation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold ig-text-primary mb-2.5">Zelioverse Suite</h5>
            <ul className="space-y-1.5">
              <li>
                <Link href="/products" className="hover:text-[#0095F6] hover:underline">
                  Zelioverse Overview
                </Link>
              </li>
              <li>
                <Link href="/products/zelioforms" className="hover:text-[#0095F6] hover:underline">
                  ZelioForms
                </Link>
              </li>
              <li>
                <Link href="/products/zeliosite" className="hover:text-[#0095F6] hover:underline">
                  ZelioSite
                </Link>
              </li>
              <li>
                <Link href="/products/zeliocms" className="hover:text-[#0095F6] hover:underline">
                  ZelioCMS
                </Link>
              </li>
              <li>
                <Link href="/products/zeliocard" className="hover:text-[#0095F6] hover:underline">
                  ZelioCard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold ig-text-primary mb-2.5">Turnkey Solutions</h5>
            <ul className="space-y-1.5">
              <li>
                <Link href="/solutions" className="hover:text-[#0095F6] hover:underline">
                  AI Automation for SMEs
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#0095F6] hover:underline">
                  AI Chatbots &amp; RAG
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#0095F6] hover:underline">
                  Platform Onboarding
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#0095F6] hover:underline">
                  CRM &amp; Workflow Sync
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#0095F6] hover:underline">
                  Private VPC Hosting
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold ig-text-primary mb-2.5">Company</h5>
            <ul className="space-y-1.5">
              <li>
                <Link href="/about" className="hover:text-[#0095F6] hover:underline">
                  About ZELIOK
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#0095F6] hover:underline">
                  Insights &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#0095F6] hover:underline">
                  Services-to-SaaS Model
                </Link>
              </li>
              <li>
                <Link href="/clinics" className="hover:text-[#0095F6] hover:underline">
                  Clinic Growth Brochure
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0095F6] hover:underline">
                  Contact Engineering
                </Link>
              </li>
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#0095F6] hover:underline break-all">
                  {CONTACT_INFO.email}
                </a>
              </li>
              {CONTACT_INFO.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-[#0095F6] hover:underline">
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimers */}
        <div className="space-y-1.5 py-5 border-b ig-border text-[10px] leading-relaxed ig-text-muted">
          <p>
            1. <strong>AI-First Digital Transformation Partner:</strong> ZELIOK helps businesses modernize operations through custom software, AI-powered automation, enterprise systems, and managed IT services. Mentions of third-party platforms (OpenAI, Anthropic, Google Gemini, n8n, Salesforce, HubSpot) reflect architectural compatibility.
          </p>
          <p>
            2. <strong>Data Sovereignty &amp; IP Ownership:</strong> Client proprietary data remains isolated in private virtual clouds (VPC) and is never used to train public foundation models. Custom codebases retain 100% client intellectual property ownership upon completion.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[11px] ig-text-muted">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Link href="/" className="hover:opacity-90 transition-opacity inline-flex items-center">
              <ZeliokLogo className="h-5 w-auto" />
            </Link>
            <span>
              Copyright © 2026 ZELIOK. All rights reserved. Zero-to-One Ecosystem for Logic, Intelligence &amp; Operational Knowledge.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/about" className="hover:text-[#0095F6] hover:underline">
              Privacy
            </Link>
            <span>·</span>
            <Link href="/about" className="hover:text-[#0095F6] hover:underline">
              Terms
            </Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-[#0095F6] hover:underline">
              Contact
            </Link>
            <span>·</span>
            <span className="font-medium ig-text-secondary">Global / English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
