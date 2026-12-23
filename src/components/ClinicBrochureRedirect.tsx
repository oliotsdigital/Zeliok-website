"use client";

import React, { useEffect } from "react";
import { CONTACT_INFO } from "@/data/website-data";
import { Icon } from "@/components/icons";

/**
 * Immediately opens the ZELIOK Clinic Growth Brochure PDF in the browser,
 * while rendering an accessible fallback card with direct view/download and contact links.
 */
export function ClinicBrochureRedirect() {
  useEffect(() => {
    window.location.replace(CONTACT_INFO.clinicBrochurePath);
  }, []);

  return (
    <main className="max-w-[935px] mx-auto px-4 sm:px-6 pt-10 pb-16">
      <section className="rounded-2xl border ig-border p-6 sm:p-10 ig-elevated text-center space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-[#0095F6]/15 text-[#0095F6] flex items-center justify-center mx-auto">
          <Icon name="file-text" className="w-6 h-6" />
        </div>

        <div>
          <span className="text-[11px] font-mono font-bold tracking-wider text-[#0095F6] uppercase block mb-1.5">
            ZELIOK FOR CLINICS
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Opening ZELIOK Clinic Growth Brochure
          </h1>
          <p className="text-sm ig-text-secondary mt-2 max-w-md mx-auto leading-relaxed">
            If the PDF does not open automatically in your browser, use the buttons below to view or download it.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href={CONTACT_INFO.clinicBrochurePath}
            className="px-5 py-2.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold transition-colors"
          >
            Open Brochure PDF →
          </a>
          <a
            href={CONTACT_INFO.clinicBrochurePath}
            download="Zeliok Clinic Growth Brochure.pdf"
            className="px-5 py-2.5 rounded-xl ig-surface text-xs font-semibold"
          >
            Download PDF
          </a>
        </div>

        <div className="pt-5 border-t ig-border flex flex-wrap items-center justify-center gap-4 text-xs ig-text-secondary">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#0095F6]"
          >
            <Icon name="mail" className="w-3.5 h-3.5 text-[#0095F6]" />
            <span>{CONTACT_INFO.email}</span>
          </a>
          {CONTACT_INFO.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-[#0095F6]"
            >
              <Icon name="phone" className="w-3.5 h-3.5 text-[#0095F6]" />
              <span>{phone}</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
