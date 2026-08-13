import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header({ onQuote }: { onQuote: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/95 backdrop-blur shadow-card"
          : "border-b border-transparent bg-background/70 backdrop-blur-sm",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-display text-[17px] font-medium tracking-tight text-primary">
            Khemas Engineers
          </span>
          <span className="mt-1 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
            Flow Instrumentation
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <a
            href="#products"
            className="font-display text-sm text-foreground/80 transition-colors hover:text-brand"
          >
            Products
          </a>
          <a
            href="#contact"
            className="font-display text-sm text-foreground/80 transition-colors hover:text-brand"
          >
            Contact
          </a>
          <Button className="h-11 rounded-lg px-5" onClick={onQuote}>
            Get Quote
          </Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Button className="h-11 rounded-lg px-4 text-[13px]" onClick={onQuote}>
            Get Quote
          </Button>
          <Button
            variant="outline"
            className="size-11 rounded-lg p-0"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-2">
            <a
              href="#products"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center text-[15px]"
            >
              Products
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center text-[15px]"
            >
              Contact
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
