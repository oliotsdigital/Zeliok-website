"use client";

import React, { useState } from "react";
import { Icon } from "@/components/icons";
import { useModals } from "@/context/ModalContext";
import { submitEnquiryToGoogleSheet } from "@/lib/enquiries";
import { CONTACT_INFO } from "@/data/website-data";

export default function ContactPage() {
  const { showToast } = useModals();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [scope, setScope] = useState("AI Agents & Swarms");
  const [budget, setBudget] = useState("$5k - $15k");
  const [timeline, setTimeline] = useState("Within 2-4 weeks");
  const [needsNDA, setNeedsNDA] = useState(false);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    setIsSubmitting(true);

    const result = await submitEnquiryToGoogleSheet({
      source: "Contact Form",
      name,
      email,
      company,
      topic: scope,
      timeline,
      budget,
      needsNDA,
      message: notes || `Full inquiry for ${scope}`,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || "Unable to submit inquiry. Please try again.");
      return;
    }

    setSubmitted(true);
    showToast("Architecture inquiry saved! We will reply within 24 hours.");
  };

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-12 space-y-6">
      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
          DIRECT ARCHITECTURE INQUIRY
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          Tell Us What You Want to Automate or Build.
        </h1>
        <p className="text-sm ig-text-secondary mt-2.5 max-w-2xl leading-relaxed">
          Connect directly with a ZELIOK Solutions Architect. No sales gatekeeping — we evaluate feasibility, schemas, and timelines directly.
        </p>
      </section>

      <section className="rounded-2xl border ig-border p-6 sm:p-8 ig-elevated">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-xs font-mono font-bold text-[#0095F6] uppercase tracking-wider mb-3">
                01. Your Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold block mb-1">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border ig-border ig-primary text-sm focus:outline-none focus:border-[#0095F6]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-semibold block mb-1">
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="maya@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border ig-border ig-primary text-sm focus:outline-none focus:border-[#0095F6]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-company" className="text-xs font-semibold block mb-1">
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Acme Technologies"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border ig-border ig-primary text-sm focus:outline-none focus:border-[#0095F6]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t ig-border">
              <h2 className="text-xs font-mono font-bold text-[#0095F6] uppercase tracking-wider mb-3">
                02. Primary Objective
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "AI Agents & Swarms",
                  "Workflow & Process Automation",
                  "Third-Party Tool Setup (n8n/OpenAI)",
                  "Custom AI Web App / SaaS",
                  "Private VPC Model Deployment",
                  "AI Readiness Audit",
                ].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setScope(item)}
                    className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all cursor-pointer ${
                      scope === item
                        ? "bg-[#0095F6] text-white border-[#0095F6]"
                        : "ig-primary ig-border hover:border-[#0095F6]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t ig-border">
              <h2 className="text-xs font-mono font-bold text-[#0095F6] uppercase tracking-wider mb-3">
                03. Target Timeline &amp; Budget
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="contact-timeline" className="text-xs font-semibold block mb-1">
                    Deployment Timeline
                  </label>
                  <select
                    id="contact-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border ig-border ig-primary text-xs sm:text-sm focus:outline-none focus:border-[#0095F6]"
                  >
                    <option>Immediate (1-2 weeks)</option>
                    <option>Within 2-4 weeks</option>
                    <option>Next Quarter</option>
                    <option>Exploratory / Discovery</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-budget" className="text-xs font-semibold block mb-1">
                    Estimated Project Investment
                  </label>
                  <select
                    id="contact-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border ig-border ig-primary text-xs sm:text-sm focus:outline-none focus:border-[#0095F6]"
                  >
                    <option>&lt; $5,000 (Turnkey Setup)</option>
                    <option>$5k - $15k (Custom Solution)</option>
                    <option>$15k - $50k (Enterprise SaaS / Swarms)</option>
                    <option>$50k+ (Full-Scale System Modernization)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t ig-border">
              <label htmlFor="contact-notes" className="text-xs font-semibold block mb-1">
                Project Notes &amp; Systems to Integrate
              </label>
              <textarea
                id="contact-notes"
                rows={3}
                placeholder="Describe your current tools (e.g. Salesforce, Slack, Postgres), data schemas, and the specific tasks you wish to automate..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border ig-border ig-primary text-sm focus:outline-none focus:border-[#0095F6] resize-none"
              />

              <div className="mt-3 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="nda-toggle"
                  checked={needsNDA}
                  onChange={(e) => setNeedsNDA(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0095F6]"
                />
                <label htmlFor="nda-toggle" className="text-xs ig-text-secondary cursor-pointer">
                  Require Mutual Non-Disclosure Agreement (NDA) before sharing technical schemas.
                </label>
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              {submitError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs text-rose-500 font-medium"
                >
                  {submitError}
                </div>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] disabled:opacity-60 text-white font-semibold text-sm transition-all cursor-pointer"
              >
                {isSubmitting ? "Submitting Inquiry..." : "Submit Architecture Inquiry"}
              </button>
              <span className="text-[11px] ig-text-muted text-center block">
                Guaranteed response within 24 business hours from a senior solutions engineer.
              </span>
            </div>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <Icon name="check" className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Inquiry Confirmed.</h2>
            <p className="text-sm ig-text-secondary max-w-md mx-auto leading-relaxed">
              Thank you, {name || "there"}. We have registered your request for{" "}
              <strong className="ig-text-primary">{scope}</strong> with a timeline of{" "}
              <span className="font-mono text-[#0095F6]">{timeline}</span>.
            </p>
            {needsNDA && (
              <div className="p-3 rounded-xl ig-surface border ig-border text-xs max-w-sm mx-auto">
                Our team will initiate our standard mutual NDA to{" "}
                <strong className="font-mono">{email}</strong> prior to our technical call.
              </div>
            )}
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        )}
      </section>

      {/* Direct Contact Channels (From Official Brochure) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a
          href={`mailto:${CONTACT_INFO.email}`}
          className="rounded-2xl border ig-border p-4 ig-elevated hover:border-[#0095F6] transition-colors flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-[#0095F6]/15 text-[#0095F6] flex items-center justify-center shrink-0">
            <Icon name="mail" className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
              Email
            </span>
            <span className="text-xs font-semibold break-all">{CONTACT_INFO.email}</span>
          </div>
        </a>

        <div className="rounded-2xl border ig-border p-4 ig-elevated flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#0095F6]/15 text-[#0095F6] flex items-center justify-center shrink-0">
            <Icon name="phone" className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-mono font-bold text-[#0095F6] uppercase block">
              Phone / WhatsApp
            </span>
            <div className="flex flex-col text-xs font-semibold gap-0.5 mt-0.5">
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-[#0095F6]"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>
        </div>

        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border ig-border p-4 ig-elevated hover:border-[#0095F6] transition-colors flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
            <Icon name="message" className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase block">
              WhatsApp &amp; Web
            </span>
            <span className="text-xs font-semibold block">Chat on WhatsApp</span>
            <span className="text-[11px] ig-text-muted">{CONTACT_INFO.websiteDisplay}</span>
          </div>
        </a>
      </section>

      <section className="text-center text-xs ig-text-muted">
        <p className="font-semibold ig-text-secondary">
          ZELIOK Headquarters — India · Serving Enterprise Clients Worldwide
        </p>
        <p className="mt-1">
          Zero-to-One Ecosystem for Logic, Intelligence &amp; Operational Knowledge.
        </p>
      </section>
    </main>
  );
}
