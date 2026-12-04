# Equipment Rental Platform (Client)

A marketplace where owners list equipment and customers search, book and pay for rentals. This is the **Next.js client**. The Express API lives in a separate repository.

**Live site:** https://equipment-rental-server-3ppr.vercel.app/  
**Server repository:** https://github.com/sakibrafi2002/equipment-rental-server  
**Server (API) URL:** https://equipment-rental-server-nine.vercel.app/  

## Purpose

Rent the right equipment, or put idle equipment to work. Customers find equipment by category, location and price, book exact dates and pay securely. Owners manage listings and rentals. Admins approve listings and oversee the platform.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | Admin123 |
| Owner | owner@example.com | Owner123 |
| Customer | customer@example.com | Customer123 |

Payments run in Stripe test mode. Use card `4242 4242 4242 4242`, any future expiry, any CVC.

## Key features

- Email/password and Google login (BetterAuth) with JWT-based API access and role-based access (Customer, Owner, Admin)
- Home page with an animated banner, featured equipment, categories, how it works, why choose us and customer reviews (Framer Motion)
- All Equipment page with server-side search, filters, sorting and pagination
- Private equipment details page, favorites, and a booking modal with a live price estimate
- Stripe Checkout payment with payment success and cancelled pages
- Customer dashboard: My Rentals (paginated), Favorites, Profile
- Owner dashboard: Add/Update/Delete equipment, equipment rentals, analytics with charts
- Admin dashboard: users and roles, equipment approval, all rentals, analytics with charts
- Image upload with imgbb, dark and light theme (saved in local storage), fully responsive
- Custom loading, 404 and error pages

## Tech stack and npm packages

Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui (Radix UI), better-auth, @better-auth/mongo-adapter, mongodb, framer-motion, recharts, lucide-react, sonner, next-themes, clsx, tailwind-merge, class-variance-authority.

See `package.json` for the full list and versions.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Create the demo accounts once with `npm run seed`.

## Environment variables

See `.env.example` for the names: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_IMGBB_API_KEY`, `MONGODB_URI`, `DB_NAME`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. No real keys are stored in this repository.

## Credits

Banner photo by PHOTOGRAPHER NAME on Unsplash/Pexels. Sample equipment, reviews and accounts are demo data.