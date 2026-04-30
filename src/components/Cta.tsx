"use client";

import { ArrowRight } from "lucide-react";
import { ctaData } from "@/data/cta.data";

export default function Cta() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="rounded-2xl border border-border bg-[oklch(0.97_0.02_158)] p-10 md:p-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.04em] leading-[1.1] text-foreground">
            {ctaData.title}
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            {ctaData.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={ctaData.primary.href}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-colors"
          >
            {ctaData.primary.label}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={ctaData.secondary.href}
            className="inline-flex items-center justify-center h-11 px-6 rounded-md bg-white border border-border text-foreground hover:bg-secondary text-sm font-medium transition-colors"
          >
            {ctaData.secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
