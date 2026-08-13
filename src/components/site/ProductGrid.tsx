import { ArrowRight } from "lucide-react";

import { products, type Product } from "@/data/products";

export function ProductGrid({ onSelect }: { onSelect: (product: Product) => void }) {
  return (
    <section id="products" className="border-b border-border py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Product range</p>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight text-primary">
            Industrial Rotameters for Reliable Flow Measurement
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Choose the right rotameter based on your fluid, flow range, pressure, temperature and
            process conditions.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <button
                type="button"
                onClick={() => onSelect(product)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-card transition-all hover:border-brand/50 hover:shadow-elevated focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span className="block overflow-hidden border-b border-border bg-surface">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[17px] text-primary">{product.name}</h3>
                  <span className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">
                    {product.descriptor}
                  </span>
                  <span className="font-display mt-5 inline-flex min-h-11 items-center gap-2 text-[14px] text-brand">
                    View Product Details
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
