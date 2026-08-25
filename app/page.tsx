import { HeroBanner } from "@/components/homepage/hero-banner";
import { EstateStatement } from "@/components/homepage/estate-statement";
import { CatalogIndex } from "@/components/homepage/catalog-index";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { CuratorsPicks } from "@/components/homepage/curators-picks";
import { BestSellers } from "@/components/homepage/best-sellers";
import { EstateSale } from "@/components/homepage/estate-sale";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { WhyEstate } from "@/components/homepage/why-estate";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <EstateStatement />
      <CatalogIndex />
      <FeaturedCollection />
      <NewArrivals />
      <CuratorsPicks />
      <BestSellers />
      <EstateSale />
      <CustomerReviews />
      <WhyEstate />
      <Newsletter />
    </>
  );
}
