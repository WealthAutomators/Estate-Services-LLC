import { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Eleanor Whitmore",
    rating: 5,
    text: "The merino wool throw is exactly what I hoped for — soft, lightweight, and beautifully made. It has become the one blanket everyone reaches for on the sofa.",
    location: "Portland, OR",
    product: "Merino Wool Throw Blanket",
  },
  {
    id: "2",
    name: "James Okonkwo",
    rating: 5,
    text: "Ordered the ceramic pour-over set and the leather journal together. Both arrived carefully packaged and feel genuinely well-crafted. This is my new go-to for gifts.",
    location: "Chicago, IL",
    product: "Ceramic Pour-Over Coffee Set",
  },
  {
    id: "3",
    name: "Sofia Reyes",
    rating: 5,
    text: "The weekender bag is stunning in person. The leather has already started to develop a beautiful patina after two trips. Worth every penny.",
    location: "Austin, TX",
    product: "Full-Grain Leather Weekender",
  },
  {
    id: "4",
    name: "Daniel Chen",
    rating: 4,
    text: "Found everything I needed for a kitchen refresh in one order — Dutch oven, cutting boards, and the pour-over set. Fast shipping and everything matched the descriptions.",
    location: "Seattle, WA",
    product: "Cast Iron Dutch Oven 5Qt",
  },
  {
    id: "5",
    name: "Margaret Hughes",
    rating: 5,
    text: "The beeswax candles are lovely — a warm glow and a subtle honey scent without being overpowering. Already planning to order another set.",
    location: "Charleston, SC",
    product: "Beeswax Pillar Candle Collection",
  },
  {
    id: "6",
    name: "Thomas Brennan",
    rating: 5,
    text: "Bought the Montessori sensory board for my niece and the organic swaddle set for a friend's new baby. Both were hits. Quality you can feel immediately.",
    location: "Denver, CO",
    product: "Montessori Sensory Board",
  },
  {
    id: "7",
    name: "Priya Sharma",
    rating: 5,
    text: "The rosehip facial oil absorbed instantly and left my skin feeling nourished without any greasiness. A small luxury I will definitely reorder.",
    location: "Brooklyn, NY",
    product: "Rosehip Renewal Facial Oil",
  },
  {
    id: "8",
    name: "Robert Kim",
    rating: 5,
    text: "The waxed canvas tote is the perfect farmers market bag — sturdy, water-resistant, and it looks better with every use. Exactly the kind of thing worth keeping.",
    location: "Nashville, TN",
    product: "Waxed Canvas Market Tote",
  },
];

export const featuredTestimonial = testimonials[0];
export const supportingTestimonials = testimonials.slice(1, 3);
