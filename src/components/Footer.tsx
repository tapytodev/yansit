import { Heart } from "lucide-react";
import { footerData } from "@/data/footer.data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-1.5 mb-3">
            <Heart className="h-4 w-4 fill-foreground text-foreground" />
            <span className="text-base font-semibold tracking-[-0.02em]">
              {footerData.brand}
            </span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            {footerData.tagline}
          </p>
        </div>
        {footerData.groups.map((group) => (
          <div key={group.title}>
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-3">
              {group.title}
            </h4>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-foreground hover:text-muted-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} {footerData.brand}. Tüm hakları saklıdır.
          </span>
          <span className="opacity-60">
            Powered by{" "}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener"
              className="underline-offset-2 hover:underline"
            >
              tapy.to
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
