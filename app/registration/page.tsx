import type { Metadata } from "next";
import { Check, Info } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { FeeTable } from "@/components/common/fee-table";
import { RegistrationForm } from "@/components/forms/registration-form";
import { feeNotes, registrationInclusions } from "@/content/fees";

export const metadata: Metadata = {
  title: "Registration",
  description: "Registration categories, fees, and form for CVMI 2027.",
};

export default function RegistrationPage() {
  return (
    <>
      <PageHero
        breadcrumb="Registration"
        title="Registration"
        subtitle="Secure your place at CVMI 2027. Early-bird rates are available for a limited time."
      />

      {/* Fees */}
      <section className="py-section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Fees"
            title="Registration Categories"
            description="Rates are listed for Indian (INR) and foreign (USD) delegates across early-bird and late windows."
          />

          <div className="mt-10">
            <FeeTable />
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <Info className="size-5 text-maroon" /> Notes
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-on-surface-variant">
                {feeNotes.map((n) => (
                  <li key={n} className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-maroon" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-emerald/20 bg-emerald/5 p-6">
              <h3 className="text-lg font-bold text-emerald">Registration Includes</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {registrationInclusions.map((i) => (
                  <li key={i} className="flex items-center gap-2.5 text-on-surface-variant">
                    <Check className="size-4 shrink-0 text-emerald" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-surface py-section">
        <div className="container-page max-w-3xl">
          <SectionHeading
            eyebrow="Register"
            title="Registration Form"
            description="Complete the form below to begin your registration. This is a demonstration form — no payment is processed."
          />
          <div className="mt-10 rounded-md border border-border bg-card p-6 shadow-[var(--shadow-ambient)] sm:p-8">
            <RegistrationForm />
          </div>
        </div>
      </section>
    </>
  );
}
