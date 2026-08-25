"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { curatorsPicks } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function CuratorsPicks() {
  const heroProduct = getProductBySlug(curatorsPicks.heroProduct);
  const products = curatorsPicks.products.map((slug) => getProductBySlug(slug)).filter(Boolean);

  if (!heroProduct) return null;

  return (
    <section className="border-b border-border bg-background py-16 md:py-20">
      <Container>
        <div className="mb-12">
          <h2 className="font-heading text-2xl font-semibold tracking-wide text-primary md:text-3xl">
            The Curator&apos;s Picks
          </h2>
          <p className="mt-2 text-muted-foreground">A handful of things we&apos;d keep close.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-12">
          {/* Oversized hero product */}
          <div className="md:col-span-5">
            <span className="mb-2 block font-heading text-[10px] uppercase tracking-widest text-highlight">Selected / 01</span>
            <ProductCard product={heroProduct} />
            <p className="mt-3 text-sm italic text-muted-foreground">{curatorsPicks.notes[0]}</p>
          </div>

          {/* Portrait image */}
          <motion.div
            className="relative overflow-hidden border border-border md:col-span-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[3/4] md:aspect-auto md:h-full md:min-h-[360px]">
              <Image
                src={curatorsPicks.portraitImage}
                alt="Curated selection"
                fill
                className="object-cover"
                sizes="30vw"
              />
              <span className="absolute bottom-4 left-4 bg-primary/80 px-3 py-1 font-heading text-[10px] uppercase tracking-widest text-primary-foreground">
                Curator&apos;s Note
              </span>
            </div>
          </motion.div>

          {/* Three smaller products */}
          <div className="grid gap-5 sm:grid-cols-3 md:col-span-4 md:grid-cols-1">
            {products.map((product, i) => product && (
              <div key={product.id}>
                <span className="mb-2 block font-heading text-[10px] uppercase tracking-widest text-muted-foreground">
                  Selected / {String(i + 2).padStart(2, "0")}
                </span>
                <ProductCard product={product} />
                {curatorsPicks.notes[i + 1] && (
                  <p className="mt-2 text-xs italic text-muted-foreground">{curatorsPicks.notes[i + 1]}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
