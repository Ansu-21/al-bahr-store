# Al-Bahr store

Premium direct-to-consumer storefront for Al-Bahr chutney powders and pickles (Trichy, Tamil Nadu).

Stack: Next.js 16 (App Router), Tailwind CSS v4, GSAP + ScrollTrigger, Framer Motion, Lenis.

```bash
npm install
npm run dev   # http://localhost:3000
```

## Status

- [x] Brand assets inspected, design tokens from the brochure (`src/app/globals.css`)
- [x] Home: cinematic hero, brand intro, product collection
- [x] Product detail pages (`/products/[slug]`)
- [ ] Serving ideas, why Al-Bahr, brand story, footer
- [ ] Cart, checkout, Razorpay (server-verified + webhooks)
- [ ] Database, orders, tracking, inventory
- [ ] Admin dashboard

## Content rules

Prices, sizes, net weights, stock, ingredients and allergens live in `src/data/products.ts`
and stay `null`/empty until Al-Bahr supplies them. The UI shows a dashed "pending" tag
instead of guessing. Do not add certifications, hygiene or nutrition claims the business
has not substantiated.
