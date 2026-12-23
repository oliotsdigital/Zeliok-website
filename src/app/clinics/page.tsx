import type { Metadata } from "next";
import { ClinicBrochureRedirect } from "@/components/ClinicBrochureRedirect";

export const metadata: Metadata = {
  title: "ZELIOK Clinic Growth Brochure",
  description:
    "AI-powered growth & patient engagement for clinics by ZELIOK.",
};

export default function ClinicsPage() {
  return <ClinicBrochureRedirect />;
}
