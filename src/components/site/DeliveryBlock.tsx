import { Truck, Timer } from "lucide-react";

import { DELIVERY } from "@/data/products";

export function DeliveryBlock() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-surface p-4">
        <p className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          <Timer className="size-3.5" aria-hidden="true" /> Faster Delivery
        </p>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted-foreground">Market Standard</dt>
            <dd className="text-right">{DELIVERY.marketStandard}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted-foreground">Khemas Engineers</dt>
            <dd className="font-display text-right text-brand">{DELIVERY.khemas}</dd>
          </div>
        </dl>
      </div>
      <div className="rounded-xl border border-border bg-surface p-4">
        <p className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          <Truck className="size-3.5" aria-hidden="true" /> Free Warehouse Delivery
        </p>
        <p className="mt-2 text-sm">{DELIVERY.warehouse}</p>
        <p className="mt-2 text-[13px] text-muted-foreground">
          Helping reduce procurement and logistics costs.
        </p>
      </div>
    </div>
  );
}
