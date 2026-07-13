# Dehwar Shopping Center

A modern, glassmorphism-styled e-commerce storefront for Pakistan, built with
React, React Router, Context API and Firebase (Auth, Firestore, Storage).
Ships with dark/light mode, a full customer shopping flow (browse → cart →
Cash on Delivery checkout), and a protected admin dashboard.

The site runs immediately on **demo data** — you can browse it, add things to
the cart, and click through checkout before you ever touch Firebase. Connect
Firebase when you're ready to accept real accounts, real products and real
orders.

---

## 1. Install

```bash
npm install
```

## 2. Run locally (demo mode)

```bash
npm run dev
```

Open the printed local URL. Everything works except: registering/logging in,
placing an order that's actually saved, and the admin dashboard (all of these
need Firebase).

---

## 3. Connect Firebase

1. Go to the [Firebase Console](https://console.firebase.google.com/) → **Add project**.
2. Inside your project, click the **Web** (`</>`) icon to register a web app.
   Copy the config values shown.
3. In this project, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Paste your values into `.env`:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_ADMIN_EMAIL=admin@dehwar.com
   ```
5. In the Firebase Console, enable:
   - **Authentication** → Sign-in method → **Email/Password**
   - **Firestore Database** → Create database (start in production mode)
   - **Storage** → Get started
6. Deploy the included security rules (requires the [Firebase CLI](https://firebase.google.com/docs/cli)):
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init firestore storage   # point it at your existing project
   firebase deploy --only firestore:rules,storage
   ```
   The rules in `firestore.rules` and `storage.rules` already match
   `VITE_ADMIN_EMAIL` — if you change that email, update the `isAdmin()`
   check in both rules files too.
7. Restart the dev server so the new `.env` values are picked up:
   ```bash
   npm run dev
   ```

### Making yourself the admin

1. Register a normal account on the site using the **same email** as
   `VITE_ADMIN_EMAIL` in your `.env`.
2. That account will now see an **Admin** badge in the navbar and can visit
   `/admin`. Every other account is treated as a regular customer and is
   blocked from all `/admin/*` routes.

### Seeding products

The storefront shows the built-in demo catalogue (`src/data/products.js`)
until you add real products from **Admin → Products → Add Product**. Once
Firestore's `products` collection has at least one document, it takes over
from the demo data automatically.

---

## 4. Project Structure

```
src/
  components/     Navbar, Footer, ProductCard, route guards, etc.
  context/        Auth, Cart, Theme — React Context providers
  data/           Demo products, categories, reviews (fallback data)
  firebase/       Firebase app initialization
  pages/          Customer-facing routes
  pages/admin/    Admin dashboard routes (protected)
  services/       Firestore/Storage read & write helpers
  styles/         Design tokens + global CSS (glassmorphism, themes)
```

## 5. Firestore Collections

| Collection   | Purpose                                              |
|--------------|-------------------------------------------------------|
| `users`      | Customer profile info (name, email, created date)     |
| `products`   | Product catalogue, managed from the admin panel        |
| `categories` | Product categories                                     |
| `orders`     | Placed orders, status, tracking number                 |
| `cart`       | Reserved for server-synced carts (currently local-only) |
| `settings`   | Homepage banner content                                 |

## 6. Build & Deploy

```bash
npm run build
```

This outputs static files to `dist/`. Deploy them to any static host:

**Firebase Hosting**
```bash
firebase init hosting   # set public directory to "dist", configure as SPA: yes
firebase deploy --only hosting
```

**Vercel / Netlify** — just point either at this repo; both auto-detect Vite.
Remember to add the same `VITE_...` environment variables in your host's
dashboard, since `.env` is not committed to git.

---

## 7. Notes & Next Steps

- Payment method is Cash on Delivery only, as specified — no payment gateway
  is wired up.
- Shipping is fixed to **TCS Courier**; tracking numbers are entered manually
  by an admin from **Admin → Orders**.
- Product images can be uploaded directly from the admin panel (stored in
  Firebase Storage), or you can paste any external image URL.
- This is a solid production-shaped starting point, not a finished, audited
  storefront — review the Firestore/Storage rules, add rate limiting on
  order creation, and test thoroughly before taking real payments or orders
  from the public.
