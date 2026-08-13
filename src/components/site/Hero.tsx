import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-rotameter.jpg";

export function Hero({ onQuote }: { onQuote: () => void }) {
  return (
    <section id="top" className="border-b border-border bg-surface pt-24 md:pt-28">
      <div className="container-page grid items-center gap-12 pb-16 md:pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        <div>
          <p className="eyebrow">Flow-Measuring Rotameters</p>
          <h1 className="mt-5 text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.06] text-primary">
            Accurate Flow Measurement for Industrial Applications
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-foreground/85">
            Reliable rotameters for measuring liquid, gas, steam and vapour across industrial
            processes.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            Khemas Engineers offers Glass Tube, Metal Tube, Bypass and Purge-Type Rotameters,
            designed for accurate flow measurement, durable construction and dependable industrial
            performance.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-lg border-input px-6 text-[15px]"
            >
              <a href="#products">Get Product Details</a>
            </Button>
            <Button className="h-12 rounded-lg px-6 text-[15px]" onClick={onQuote}>
              Request a Quote
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-8 sm:grid-cols-3">
            {[
              ["Product range", "4 rotameter configurations"],
              ["Media measured", "Liquid, gas, steam, vapour"],
              ["Delivery", "In as little as 3 Days*"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                  {k}
                </dt>
                <dd className="font-display mt-2 text-[15px] text-primary">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-first overflow-hidden rounded-2xl border border-border bg-card lg:order-none">
          <img
            src={heroImage}
            alt="Stainless steel rotameter flowmeters installed on process piping in an industrial plant"
            width={1280}
            height={1024}
            className="aspect-4/3 size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
