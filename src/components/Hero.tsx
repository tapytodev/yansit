"use client";

import { ArrowRight, Heart } from "lucide-react";
import Image from "next/image";
import { heroData } from "@/data/hero.data";

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-6 pb-12">
      <div className="bg-[oklch(0.95_0_0)] rounded-2xl p-10 md:p-14 flex flex-col md:flex-row md:items-center gap-10 md:gap-0">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-6">
            <Heart className="h-[18px] w-[18px] fill-foreground text-foreground" />
            <span className="text-lg font-semibold tracking-[-0.02em] text-foreground">
              {heroData.brand}
            </span>
          </div>
          <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-bold text-foreground leading-[1.02] tracking-[-0.04em]">
            {heroData.title[0]}
            <br />
            {heroData.title[1]}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-md leading-relaxed">
            {heroData.subtitle}
          </p>
          <div className="mt-8">
            <a
              href={heroData.cta.href}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-colors"
            >
              {heroData.cta.label}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
        <div className="flex-shrink-0 w-full md:w-[420px] mix-blend-multiply">
          <Image
            src={heroData.image}
            alt={heroData.imageAlt}
            width={840}
            height={560}
            className="w-full h-auto rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
