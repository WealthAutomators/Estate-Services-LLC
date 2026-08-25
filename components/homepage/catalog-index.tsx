"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { homepageCatalogIndex } from "@/data/navigation";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";

export function CatalogIndex() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const hoveredCategory = categories.find((c) => c.slug === hoveredSlug);

  return (
    <section className="border-b border-border bg-card py-16 md:py-20">
      <Container>
        <h2 className="font-heading mb-12 text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          The Catalog
        </h2>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ul className="space-y-0">
              {homepageCatalogIndex.map((item) => (
                <li key={item.number + item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-4 border-b border-border py-4 transition-colors hover:border-accent/40 md:gap-6 md:py-5"
                    onMouseEnter={() => setHoveredSlug(item.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                  >
                    <span className="font-heading w-8 text-sm text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent">
                      {item.number}
                    </span>
                    <span className="font-heading flex-1 text-lg font-medium tracking-wide text-primary transition-transform duration-300 group-hover:translate-x-2 md:text-xl lg:text-2xl">
                      {item.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-accent opacity-0 transition-all duration-300 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden lg:col-span-5 lg:block">
            <AnimatePresence mode="wait">
              {hoveredCategory && (
                <motion.div
                  key={hoveredCategory.slug}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3 }}
                  className="sticky top-32"
                >
                  <div className="relative aspect-[4/5] overflow-hidden border border-border">
                    <Image
                      src={hoveredCategory.image}
                      alt={hoveredCategory.name}
                      fill
                      className="object-cover"
                      sizes="40vw"
                    />
                  </div>
                  <p className="mt-4 font-heading text-sm text-muted-foreground">{hoveredCategory.description}</p>
                </motion.div>
              )}
            </AnimatePresence>
            {!hoveredCategory && (
              <div className="sticky top-32 flex aspect-[4/5] items-center justify-center border border-dashed border-border">
                <p className="font-heading text-sm text-muted-foreground">Hover a category to preview</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
