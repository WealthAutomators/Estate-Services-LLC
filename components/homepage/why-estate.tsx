import { Eye, ShoppingCart, Sparkles, Tag } from "lucide-react";
import { whyEstateFeatures } from "@/data/homepage";
import { Container } from "@/components/ui/container";

const iconMap = {
  eye: Eye,
  tag: Tag,
  cart: ShoppingCart,
  sparkle: Sparkles,
};

export function WhyEstate() {
  return (
    <section className="border-b border-border bg-card py-16 md:py-20">
      <Container>
        <h2 className="font-heading mb-12 text-center text-2xl font-semibold tracking-wide text-primary md:text-3xl">
          Why Shop Estate?
        </h2>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyEstateFeatures.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] || Eye;
            return (
              <div key={feature.id} className="text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-border">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
