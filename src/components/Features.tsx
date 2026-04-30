"use client";

import {
  Users,
  Lock,
  Sparkles,
  Workflow,
  Link as LinkIcon,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { featuresData } from "@/data/features.data";

const iconMap: Record<string, LucideIcon> = {
  Users,
  Lock,
  Sparkles,
  Workflow,
  Link: LinkIcon,
  Timer,
};

export default function Features() {
  return (
    <section id="features" className="bg-neutral-900 text-neutral-100">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-medium text-neutral-400 mb-3">
          {featuresData.eyebrow}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.04em] leading-[1.1] text-neutral-100 mb-12">
          {featuresData.title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
          {featuresData.items.map((item) => {
            const Icon = iconMap[item.icon] ?? Users;
            return (
              <div key={item.title} className="flex gap-4">
                <div className="w-9 h-9 rounded-md bg-neutral-800 border border-neutral-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-neutral-300" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-neutral-100 mb-1 tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
