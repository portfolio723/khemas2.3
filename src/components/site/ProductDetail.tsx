import { X } from "lucide-react";

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { DeliveryBlock } from "./DeliveryBlock";
import { DELIVERY, type Product } from "@/data/products";
import { useIsMobile } from "@/hooks/use-mobile";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[11px] tracking-[0.14em] text-muted-foreground uppercase">{children}</h3>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductDetail({
  product,
  open,
  onOpenChange,
  onQuote,
}: {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onQuote: () => void;
}) {
  const isMobile = useIsMobile();

  if (!product) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={isMobile ? "bottom" : "right"}
        aria-label={`${product.name} details`}
        className={
          isMobile
            ? "flex h-[92vh] flex-col gap-0 rounded-t-2xl p-0 [&>button]:hidden"
            : "flex w-full flex-col gap-0 p-0 sm:max-w-[520px] [&>button]:hidden"
        }
      >
        <div className="flex items-start justify-between gap-4 border-b border-border bg-background px-5 py-4">
          <div>
            <SheetTitle className="font-display text-[19px] text-primary">
              {product.name}
            </SheetTitle>
            <SheetDescription className="mt-1 text-[13px]">{product.subtitle}</SheetDescription>
          </div>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            aria-label="Close product details"
            className="size-11 shrink-0 rounded-lg p-0"
          >
            <X className="size-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={1024}
            height={768}
            className="aspect-4/3 w-full rounded-xl border border-border bg-surface object-cover"
          />

          <p className="mt-6 text-sm leading-relaxed text-foreground/85">{product.description}</p>

          <div className="mt-8">
            <SectionTitle>Specifications</SectionTitle>
            <dl className="mt-3 divide-y divide-border border-t border-border">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="sm:max-w-[58%] sm:text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {product.materials ? (
            <div className="mt-8">
              <SectionTitle>Materials</SectionTitle>
              <BulletList items={product.materials} />
            </div>
          ) : null}

          <div className="mt-8">
            <SectionTitle>Features</SectionTitle>
            <BulletList items={product.features} />
          </div>

          {product.accessories ? (
            <div className="mt-8">
              <SectionTitle>Accessories & Options</SectionTitle>
              <BulletList items={product.accessories} />
            </div>
          ) : null}

          <div className="mt-8">
            <SectionTitle>Delivery</SectionTitle>
            <div className="mt-3">
              <DeliveryBlock />
            </div>
          </div>

          <div className="mt-8">
            <SectionTitle>Applications</SectionTitle>
            <p className="mt-3 text-sm leading-relaxed">{product.applications}</p>
          </div>

          <p className="mt-8 text-[12px] leading-relaxed text-muted-foreground">
            {DELIVERY.disclaimer}
          </p>
        </div>

        <div className="border-t border-border bg-background px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button className="h-12 w-full rounded-lg text-[15px]" onClick={onQuote}>
            Request a Quote
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
