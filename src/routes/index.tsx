import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ProductGrid } from "@/components/site/ProductGrid";
import { ProductDetail } from "@/components/site/ProductDetail";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { QuoteModal } from "@/components/site/QuoteModal";
import { track } from "@/lib/analytics";
import type { Product } from "@/data/products";

const title = "Flow-Measuring Rotameters | Khemas Engineers";
const description =
  "Reliable Glass Tube, Metal Tube, Bypass and Purge-Type Rotameters for industrial flow measurement of liquid, gas, steam and vapour.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSource, setQuoteSource] = useState("header");

  const openQuote = (source: string) => {
    setQuoteSource(source);
    setQuoteOpen(true);
    track("quote_cta_click", { source, product_name: selected?.name });
    track("form_open", { source });
  };

  const openProduct = (product: Product) => {
    setSelected(product);
    setDetailOpen(true);
    track("product_view", { product_name: product.name });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onQuote={() => openQuote("header")} />
      <main>
        <Hero onQuote={() => openQuote("hero")} />
        <ProductGrid onSelect={openProduct} />
        <ContactSection selectedProduct={selected?.name} />
      </main>
      <Footer />

      <ProductDetail
        product={selected}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onQuote={() => {
          setDetailOpen(false);
          openQuote("product_drawer");
        }}
      />

      <QuoteModal
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        selectedProduct={selected?.name}
        source={quoteSource}
      />
    </div>
  );
}
