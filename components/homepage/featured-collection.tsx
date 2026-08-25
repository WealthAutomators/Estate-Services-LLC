"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { homepageFeaturedLayout } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { formatPrice } from "@/lib/format";

export function FeaturedCollection() {
  const heroProduct = getProductBySlug(homepageFeaturedLayout.heroProduct);
  const secondaryProducts = homepageFeaturedLayout.secondaryProducts
    .map((slug) => getProductBySlug(slug))
    .filter(Boolean);
  const smallProduct = getProductBySlug(homepageFeaturedLayout.smallProduct);

  if (!heroProduct) return null;

  return (
    <section className="border-b border-border bg-background py-16 md:py-20">
      <Container>
        <div className="mb-12">
          <h2 className="font-heading text-2xl font-semibold tracking-wide text-primary md:text-3xl">
            From the Collection
          </h2>
          <p className="mt-2 max-w-lg text-muted-foreground">
            A few things selected for the season ahead.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {/* Large lifestyle image */}
          <motion.div
            className="relative overflow-hidden border border-border md:col-span-5 md:row-span-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[4/5] md:aspect-auto md:h-full md:min-h-[480px]">
              <Image
                src={homepageFeaturedLayout.lifestyleImage}
                alt="Seasonal collection"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <span className="absolute left-4 top-4 bg-card/90 px-2 py-1 font-heading text-[10px] tracking-widest text-muted-foreground">
                NO. 014
              </span>
            </div>
          </motion.div>

          {/* Hero product */}
          <div className="md:col-span-4">
            <span className="mb-2 block font-heading text-[10px] tracking-widest text-muted-foreground">NO. 027</span>
            <ProductCard product={heroProduct} />
          </div>

          {/* Editorial panel */}
          <motion.div
            className="flex flex-col justify-center border border-border bg-card p-6 md:col-span-3 md:p-8"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-lg leading-relaxed text-primary md:text-xl">
              {homepageFeaturedLayout.editorialText}
            </p>
            <Link href="/shop" className="mt-6 font-heading text-xs font-medium uppercase tracking-widest text-accent hover:underline">
              View Full Collection →
            </Link>
          </motion.div>

          {/* Secondary products */}
          {secondaryProducts.map((product, i) => product && (
            <div key={product.id} className="md:col-span-4">
              <span className="mb-2 block font-heading text-[10px] tracking-widest text-muted-foreground">
                NO. {String(43 + i).padStart(3, "0")}
              </span>
              <ProductCard product={product} />
            </div>
          ))}

          {/* Small product with inline info */}
          {smallProduct && (
            <div className="flex flex-col justify-end border border-border bg-card p-6 md:col-span-4">
              <span className="mb-2 font-heading text-[10px] tracking-widest text-muted-foreground">NO. 043</span>
              <Link href={`/product/${smallProduct.slug}`} className="group">
                <div className="relative mb-4 aspect-square overflow-hidden border border-border">
                  <Image src={smallProduct.images[0]} alt={smallProduct.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="300px" />
                </div>
                <h3 className="font-heading text-sm font-medium text-primary">{smallProduct.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{formatPrice(smallProduct.salePrice ?? smallProduct.price)}</p>
              </Link>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
