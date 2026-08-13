import { QuoteForm } from "./QuoteForm";
import { DELIVERY } from "@/data/products";

export function ContactSection({ selectedProduct }: { selectedProduct?: string | undefined }) {
  return (
    <section id="contact" className="bg-surface py-16 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Quick enquiry</p>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight text-primary">
            Need the Right Rotameter?
          </h2>
          <p className="font-display mt-3 text-[17px] text-brand">
            Get Technical Details, Pricing & Fast Delivery
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Share your fluid type, flow range, pressure, temperature and connection requirement. Our
            team will help you select the right rotameter for your application.
          </p>
          <p className="mt-8 max-w-md text-[12px] leading-relaxed text-muted-foreground">
            {DELIVERY.disclaimer}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
          <QuoteForm selectedProduct={selectedProduct} source="contact_section" />
        </div>
      </div>
    </section>
  );
}
