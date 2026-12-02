import { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Eleanor Whitmore",
    rating: 5,
    text: "We reach for the Bamboo Cutting Board Trio every morning almost daily. Sturdy, easy to use, and hang hole for storage turned out to be genuinely useful.",
    location: "Portland, OR",
    product: "Bamboo Cutting Board Trio",
  },
  {
    id: "2",
    name: "James Okonkwo",
    rating: 5,
    text: "Got the Luxury Bath Towel Set as a gift for my sister and ended up wanting one myself. What won us both over: 600 GSM cotton.",
    location: "Chicago, IL",
    product: "Luxury Bath Towel Set",
  },
  {
    id: "3",
    name: "Sofia Reyes",
    rating: 5,
    text: "Replaced an older one with the Window-Mount Cat Perch and it's a clear upgrade. Details like the plush faux-fur bed and the no tools required make it a pleasure to use.",
    location: "Austin, TX",
    product: "Window-Mount Cat Perch",
  },
  {
    id: "4",
    name: "Daniel Chen",
    rating: 4,
    text: "Solid quality on the Creative Building Blocks Set. Storage bucket included and non-toxic materials both work well; I'd just like a couple more color options.",
    location: "Seattle, WA",
    product: "Creative Building Blocks Set",
  },
  {
    id: "5",
    name: "Margaret Hughes",
    rating: 5,
    text: "Five stars for the Handwoven Seagrass Storage Baskets. Great build quality, and features like the sustainable material work exactly as promised.",
    location: "Charleston, SC",
    product: "Handwoven Seagrass Storage Baskets",
  },
  {
    id: "6",
    name: "Thomas Brennan",
    rating: 5,
    text: "I've had the Beeswax Pillar Candle Collection for about a month and use it around the house. Highlights for me: 100% pure beeswax and natural honey scent. Exactly as described.",
    location: "Denver, CO",
    product: "Beeswax Pillar Candle Collection",
  },
  {
    id: "7",
    name: "Priya Sharma",
    rating: 5,
    text: "Really happy with the Full-Grain Leather Weekender. Canvas-lined interior was the reason I chose it, and it lives up to it. Brass hardware is a nice bonus.",
    location: "Brooklyn, NY",
    product: "Full-Grain Leather Weekender",
  },
  {
    id: "8",
    name: "Robert Kim",
    rating: 5,
    text: "The Enamel Camp Mug Set feels well made and looks even better in person. Speckled enamel finish, dishwasher safe — every detail works the way it should.",
    location: "Nashville, TN",
    product: "Enamel Camp Mug Set",
  },
];

export const featuredTestimonial = testimonials[0];
export const supportingTestimonials = testimonials.slice(1, 3);
