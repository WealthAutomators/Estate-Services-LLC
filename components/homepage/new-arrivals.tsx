"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="border-b border-border bg-card py-16 md:py-20">
      <Container>
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-wide text-primary md:text-3xl">
              New to the Catalog
            </h2>
            <p className="mt-2 text-muted-foreground">Fresh finds, newly selected.</p>
          </div>
          <a href="/new-arrivals" className="hidden font-heading text-xs font-medium uppercase tracking-widest text-accent hover:underline sm:inline">
            View All →
          </a>
        </div>
        <Carousel slidesToShow={4} className="px-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
