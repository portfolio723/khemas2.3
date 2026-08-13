import { products } from "@/data/products";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container-page grid gap-8 sm:grid-cols-2">
        <div>
          <p className="font-display text-[17px] text-primary">Khemas Engineers</p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Flow-measuring rotameters for industrial process measurement of liquid, gas, steam and
            vapour.
          </p>
        </div>
        <div className="sm:justify-self-end">
          <p className="text-[11px] tracking-[0.14em] text-muted-foreground uppercase">Products</p>
          <ul className="mt-3 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.id}>{p.name}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-border pt-6 text-[13px] text-muted-foreground">
        © {new Date().getFullYear()} Khemas Engineers. All rights reserved.
      </div>
    </footer>
  );
}
