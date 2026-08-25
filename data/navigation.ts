import { NavLink } from "@/types";

export const topBarLinks = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Customer Care", href: "/contact" },
];

export const mainNavLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/categories" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Deals", href: "/shop?sale=true" },
];

export const catalogIndex = [
  { number: "01", label: "HOME", slug: "home-kitchen", href: "/categories/home-kitchen" },
  { number: "02", label: "TECH", slug: "electronics", href: "/categories/electronics" },
  { number: "03", label: "STYLE", slug: "fashion-accessories", href: "/categories/fashion-accessories" },
  { number: "04", label: "WORK", slug: "office-supplies", href: "/categories/office-supplies" },
  { number: "05", label: "TRAVEL", slug: "travel", href: "/categories/travel" },
  { number: "06", label: "OUTDOOR", slug: "outdoor", href: "/categories/outdoor" },
  { number: "07", label: "FAMILY", slug: "baby-products", href: "/categories/baby-products" },
  { number: "08", label: "WELLNESS", slug: "health-wellness", href: "/categories/health-wellness" },
  { number: "09", label: "PETS", slug: "pet-supplies", href: "/categories/pet-supplies" },
  { number: "10", label: "PLAY", slug: "toys-games", href: "/categories/toys-games" },
];

export const homepageCatalogIndex = [
  { number: "01", label: "HOME", slug: "home-kitchen", href: "/categories/home-kitchen" },
  { number: "02", label: "TECHNOLOGY", slug: "electronics", href: "/categories/electronics" },
  { number: "03", label: "KITCHEN", slug: "home-kitchen", href: "/categories/home-kitchen" },
  { number: "04", label: "STYLE", slug: "fashion-accessories", href: "/categories/fashion-accessories" },
  { number: "05", label: "WORKSPACE", slug: "office-supplies", href: "/categories/office-supplies" },
  { number: "06", label: "TRAVEL", slug: "travel", href: "/categories/travel" },
  { number: "07", label: "OUTDOOR", slug: "outdoor", href: "/categories/outdoor" },
  { number: "08", label: "FAMILY", slug: "baby-products", href: "/categories/baby-products" },
  { number: "09", label: "WELLNESS", slug: "health-wellness", href: "/categories/health-wellness" },
  { number: "10", label: "PETS", slug: "pet-supplies", href: "/categories/pet-supplies" },
  { number: "11", label: "TOYS & GAMES", slug: "toys-games", href: "/categories/toys-games" },
  { number: "12", label: "LIGHTING", slug: "lighting", href: "/categories/lighting" },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Sale", href: "/shop?sale=true" },
  ],
  collections: [
    { label: "Home & Kitchen", href: "/categories/home-kitchen" },
    { label: "Travel", href: "/categories/travel" },
    { label: "Outdoor", href: "/categories/outdoor" },
    { label: "Lighting", href: "/categories/lighting" },
  ],
  customerCare: [
    { label: "Contact Us", href: "/contact" },
    { label: "Track Order", href: "/track-order" },
    { label: "Returns", href: "/returns" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "FAQs", href: "/faq" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
