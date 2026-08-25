"use client";

import { motion } from "framer-motion";
import { estateStatement } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function EstateStatement() {
  const lines = estateStatement.heading.split("\n");

  return (
    <section className="border-b border-border bg-background py-20 md:py-28 lg:py-32">
      <Container>
        <div className="flex gap-8 md:gap-12">
          <div className="hidden w-1 shrink-0 bg-highlight md:block" aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl leading-[1.1] tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
              {lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {estateStatement.description}
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
