"use client";

import Image from "next/image";
import Link from "next/link";
import { bestSellerLayout } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { StarRating } from "@/components/ui/star-rating";

export function BestSellers() {
  const heroProduct = getProductBySlug(bestSellerLayout.heroProduct);
  const products = bestSellerLayout.products
    .map((slug) => getProductBySlug(slug))
    .filter(Boolean);

  if (!heroProduct) return null;

  const hasDiscount = heroProduct.salePrice && heroProduct.salePrice < heroProduct.price;

  return (
    <section className="border-b border-border bg-card py-16 md:py-20">
      <Container>
        <div className="mb-12">
          <h2 className="font-heading text-2xl font-semibold tracking-wide text-primary md:text-3xl">
            Most Collected
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-12">
          {/* Large feature product */}
          <Link
            href={`/product/${heroProduct.slug}`}
            className="group relative overflow-hidden border border-border md:col-span-6 lg:col-span-5"
          >
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[480px]">
              <Image
                src={heroProduct.images[0]}
                alt={heroProduct.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="45vw"
              />
            </div>
            <div className="border-t border-border bg-background p-6">
              <h3 className="font-heading text-lg font-medium text-primary">{heroProduct.name}</h3>
              <StarRating rating={heroProduct.rating} reviews={heroProduct.reviews} className="mt-2" />
              <div className="mt-2 flex items-center gap-2">
                {hasDiscount ? (
                  <>
                    <span className="font-semibold text-accent">{formatPrice(heroProduct.salePrice!)}</span>
                    <span className="text-sm text-muted-foreground line-through">{formatPrice(heroProduct.price)}</span>
                    <span className="text-xs text-accent">-{calculateDiscount(heroProduct.price, heroProduct.salePrice!)}%</span>
                  </>
                ) : (
                  <span className="font-semibold">{formatPrice(heroProduct.price)}</span>
                )}
              </div>
            </div>
          </Link>

          {/* Four smaller products */}
          <div className="grid grid-cols-2 gap-4 md:col-span-6 lg:col-span-7 lg:grid-cols-2 lg:gap-5">
            {products.map((product) => product && (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
