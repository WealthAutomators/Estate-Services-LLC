"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];
  const headlineLines = slide.headline.split("\n");

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <Container className="relative">
        <div className="grid min-h-[520px] items-center gap-8 py-12 md:min-h-[600px] md:grid-cols-12 md:py-16 lg:min-h-[680px] lg:py-20">
          {/* Text — overlaps image boundary */}
          <motion.div
            className="relative z-10 md:col-span-7 lg:col-span-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              <span>Estate Services / Vol. 01</span>
              <span className="h-px w-8 bg-highlight" />
              <span>Curated Goods Since 2026</span>
            </div>

            <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-primary sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              {headlineLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              {slide.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-white hover:bg-accent/90">
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </div>
          </motion.div>

          {/* Portrait lifestyle image */}
          <motion.div
            className="relative md:col-span-5 md:-ml-16 lg:col-span-6 lg:-ml-24"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden border border-border md:max-w-none md:aspect-[4/5]">
              <Image
                src={slide.image}
                alt="Curated lifestyle collection"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 90vw, 45vw"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
