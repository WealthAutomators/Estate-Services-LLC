# Estate Services LLC

A curated ecommerce marketplace with a heritage catalog aesthetic — warm paper tones, editorial typography, and thoughtfully selected products across 16 categories.

Built on Next.js 16 with a full ecommerce engine: cart, wishlist, search, filters, product pages, and demo checkout.

## Brand

- **Company:** Estate Services LLC
- **Email:** donnase@gmail.com
- **Palette:** Deep Forest, Terracotta, Antique Brass, Warm Paper

## Development

```bash
npm install
npm run dev
```

## Rebrand Checklist

To rebrand, edit:

- `data/company.ts`, `styles/theme.ts`, `app/globals.css`
- `data/navigation.ts`, `data/categories.ts`, `data/products.ts`
- `data/homepage.ts`, `data/testimonials.ts`, `data/policies.ts`
- Assets in `public/logo/`, `public/hero/`, `public/banners/`, `public/categories/`, `public/products/`

Run `node scripts/download-unsplash-images.mjs` to fetch product and category images (requires `UNSPLASH_ACCESS_KEY` in environment).
