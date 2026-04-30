"use client";

import { Heart } from "lucide-react";
import { navData } from "@/data/nav.data";

export default function Navbar() {
  return (
    <nav className="sticky top-0 inset-x-0 z-50 bg-background/80 backdrop-blur border-b border-border">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-1.5">
          <Heart className="h-3.5 w-3.5 fill-foreground text-foreground" />
          <span className="text-base font-semibold tracking-[-0.02em] text-foreground">
            {navData.logo}
          </span>
        </a>
        <a
          href={navData.cta.href}
          className="inline-flex items-center justify-center h-8 px-3 rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 text-xs font-medium transition-colors"
        >
          {navData.cta.label}
        </a>
      </div>
    </nav>
  );
}
