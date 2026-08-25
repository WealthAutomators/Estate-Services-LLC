import { featuredTestimonial, supportingTestimonials, testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  return (
    <section className="border-b border-border bg-background py-16 md:py-20">
      <Container>
        <h2 className="font-heading mb-12 text-2xl font-semibold tracking-wide text-primary md:text-3xl">
          From the Guest Book
        </h2>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Featured testimonial */}
          <div className="border border-border bg-card p-8 md:p-10 lg:col-span-7">
            <StarRating rating={featuredTestimonial.rating} showCount={false} size="md" />
            <blockquote className="mt-6 font-display text-xl leading-relaxed text-primary md:text-2xl lg:text-3xl">
              &ldquo;{featuredTestimonial.text}&rdquo;
            </blockquote>
            <div className="mt-8 border-t border-border pt-6">
              <p className="font-heading font-medium text-primary">{featuredTestimonial.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{featuredTestimonial.location}</p>
              {featuredTestimonial.product && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Purchased: <span className="text-foreground">{featuredTestimonial.product}</span>
                </p>
              )}
            </div>
          </div>

          {/* Supporting testimonials */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {supportingTestimonials.map((t) => (
              <div key={t.id} className="flex-1 border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                  {t.product && (
                    <p className="mt-1 text-xs text-muted-foreground">Purchased: {t.product}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional reviews row */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(3, 6).map((t) => (
            <div key={t.id} className="border border-border bg-card p-6">
              <StarRating rating={t.rating} showCount={false} size="sm" />
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
              <p className="mt-3 text-sm font-medium">{t.name}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
