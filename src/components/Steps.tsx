"use client";

import { MessageSquare, Brain, CircleCheck, type LucideIcon } from "lucide-react";
import { stepsData } from "@/data/steps.data";

const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  Brain,
  CircleCheck,
};

const toneMap: Record<string, { card: string; band: string }> = {
  amber: { card: "bg-[#FEF7E0] border-[#F4E4A6]/60", band: "bg-[#FAE38C]" },
  blue: { card: "bg-[#EEF3FB] border-[#C2D6ED]/60", band: "bg-[#C2D6ED]" },
  mint: { card: "bg-[#EAF6F0] border-[#9FD4BA]/60", band: "bg-[#9FD4BA]" },
};

export default function Steps() {
  return (
    <section id="how" className="mx-auto max-w-5xl px-6 pt-14 pb-20">
      <p className="text-sm font-medium text-muted-foreground mb-3">
        {stepsData.eyebrow}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.04em] leading-[1.1] text-foreground mb-10">
        {stepsData.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {stepsData.items.map((item) => {
          const Icon = iconMap[item.icon] ?? MessageSquare;
          const tone = toneMap[item.tone] ?? toneMap.amber;
          return (
            <div
              key={item.title}
              className={`rounded-xl border h-full flex flex-col overflow-hidden ${tone.card}`}
            >
              <div className={`h-16 relative ${tone.band}`}>
                <div className="absolute -bottom-5 left-6 w-10 h-10 rounded-lg bg-white border border-border flex items-center justify-center">
                  <Icon className="w-[18px] h-[18px] text-foreground" />
                </div>
              </div>
              <div className="p-7 pt-9 flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2 tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
