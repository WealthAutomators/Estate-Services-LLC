"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { dealsEndTime, estateSaleProduct } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Button } from "@/components/ui/button";
import { formatPrice, calculateDiscount } from "@/lib/format";

export function EstateSale() {
  const product = getProductBySlug(estateSaleProduct);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount ? calculateDiscount(product.price, product.salePrice!) : 0;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="bg-primary py-16 md:py-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-highlight">Limited / Vol. 01</span>
              <span className="h-px w-8 bg-highlight/50" />
            </div>
            <h2 className="font-display text-3xl tracking-tight text-primary-foreground md:text-4xl lg:text-5xl">
              The Estate Sale
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-primary-foreground/75">
              Exceptional finds, limited quantities, very good reasons to take another look.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="text-sm text-primary-foreground/60">Ends in</span>
              <CountdownTimer endTime={dealsEndTime} variant="dark" />
            </div>

            <div className="mt-8 border border-primary-foreground/10 bg-primary-foreground/5 p-6">
              <Link href={`/product/${product.slug}`} className="group">
                <h3 className="font-heading text-lg font-medium text-primary-foreground group-hover:text-highlight">
                  {product.name}
                </h3>
              </Link>
              <div className="mt-3 flex items-center gap-3">
                {hasDiscount && (
                  <span className="rounded bg-accent px-2 py-0.5 text-xs font-bold text-white">-{discountPercent}%</span>
                )}
                {hasDiscount ? (
                  <>
                    <span className="text-xl font-semibold text-primary-foreground">{formatPrice(product.salePrice!)}</span>
                    <span className="text-sm text-primary-foreground/50 line-through">{formatPrice(product.price)}</span>
                  </>
                ) : (
                  <span className="text-xl font-semibold text-primary-foreground">{formatPrice(product.price)}</span>
                )}
              </div>
              <Button
                size="lg"
                className="mt-5 bg-accent text-white hover:bg-accent/90"
                onClick={handleAddToCart}
              >
                {added ? (
                  <><Check className="h-4 w-4" /> Added!</>
                ) : (
                  <><ShoppingBag className="h-4 w-4" /> Add to Cart</>
                )}
              </Button>
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden border border-primary-foreground/10 md:aspect-[4/5]">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
            {hasDiscount && (
              <span className="absolute right-4 top-4 bg-accent px-3 py-1 font-heading text-xs font-bold text-white">
                -{discountPercent}%
              </span>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
