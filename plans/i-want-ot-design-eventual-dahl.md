# Recipe + Ingredient Delivery App — Design Plan

## Context
Build a Blinkit/Zomato-style web app where users can discover recipes (AI-generated) and buy ingredients from managed inventory. The product has two distinct interfaces: a public marketing site and an authenticated app shell.

---

## Page & Flow Architecture

### 1. Public Landing Page (unauthenticated)
- **Hero section** — animated headline, product tagline, search bar teaser (non-functional, decorative CTA)
- **How it works** — 3-step explainer (Search → Get Recipe + Ingredients → Doorstep delivery)
- **Features section** — Recipe tab vs Ingredients tab callout, image search highlight
- **Contact section** — form or email link
- **Sticky top nav** — Logo + Login + Sign Up buttons (always visible)

### 2. Auth Flow
- Login modal/page — Google OAuth + Phone number (OTP)
- Sign Up modal/page — same options
- On success → redirect to **App Shell**

### 3. App Shell (authenticated interface)
**Top nav:** Logo | Search bar (prominent, centered) | Profile avatar/menu

**Homepage (post-login):**
- Minimal, motion-rich landing — subtle animations, featured dish cards, trending searches
- Two clearly separated section tabs or split layout:
  - **Recipe tab** — AI-generated cooking directions for searched dish (assuming user has ingredients)
  - **Ingredients tab** — List of ingredients needed, matched to inventory, with buy buttons

**Search Interaction:**
- Text input OR image upload
- AI identifies dish → populates both tabs simultaneously
- Recipe tab: step-by-step instructions (conversational, approximate)
- Ingredients tab: ingredient cards from inventory (name, image, price, add-to-cart)

### 4. Cart & Checkout
- Cart accessible via icon in nav (slide-in drawer)
- Checkout page:
  - Address input (saved addresses for returning users)
  - Payment methods: UPI, Card, COD
  - Order summary
  - "Place Order" CTA
- On success → redirect back to App Shell homepage

### 5. Post-Order State (App Shell Homepage)
- Everything looks the same EXCEPT: a **small persistent pop-up/toast at the bottom** showing:
  - Order items summary
  - Estimated delivery time (live countdown or ETA)
  - Dismissible once delivered

---

## Key Screens Summary

| Screen | Route | Auth |
|---|---|---|
| Landing / Marketing | `/` | Public |
| Login | `/login` | Public |
| Sign Up | `/signup` | Public |
| App Home | `/home` | Protected |
| Recipe + Ingredients | `/home` (search state) | Protected |
| Cart (drawer) | overlay | Protected |
| Checkout | `/checkout` | Protected |
| Order confirmation | redirects to `/home` | Protected |

---

## Component Breakdown

### Landing Page
- `HeroSection` — animated text, background motion, CTA
- `HowItWorks` — icon + step cards
- `FeaturesSection` — Recipe vs Ingredients split preview
- `ContactSection` — form
- `Navbar` — logo + Login/Signup buttons

### App Shell
- `AppNavbar` — logo + search bar + avatar
- `SearchBar` — text + image upload toggle
- `RecipePanel` — AI-generated steps display
- `IngredientsPanel` — ingredient cards from inventory
- `IngredientCard` — image, name, price, add-to-cart button
- `CartDrawer` — slide-in cart with quantities
- `CheckoutPage` — address + payment + summary
- `OrderToast` — bottom pop-up with ETA, persists until delivery

---

## Design Direction
- **Style:** Minimal, modern, warm — food-forward color palette (deep greens, warm whites, accent saffron/orange)
- **Motion:** Subtle entrance animations, smooth tab transitions, floating search bar
- **Typography:** Clean sans-serif, generous spacing
- **Feel:** Zomato's confidence + Blinkit's speed + a premium editorial quality

---

## Tech Considerations
- React + Vite + Tailwind CSS v4 (existing stack)
- React Router for page routing (Landing → Auth → App Shell → Checkout)
- AI recipe + image recognition: Claude API (vision + text)
- Ingredient matching: local/mock inventory data for now, real DB later
- Auth: Google OAuth + Phone OTP (mock for now, wire real provider later)
- State: React context or Zustand for cart + order state

---

## Build Order
1. Landing page (all sections, public)
2. Auth modal (login/signup UI, mock auth)
3. App Shell layout + search bar
4. Recipe tab (AI call or mock response)
5. Ingredients tab (mock inventory cards)
6. Cart drawer + Checkout page
7. Post-order toast/pop-up on homepage
8. Motion & polish pass

---

## Verification
- Navigate landing page top to bottom, confirm all sections render
- Click Login → auth flow → land on App Shell
- Search a dish → both tabs populate
- Add ingredients to cart → checkout flow → confirm redirect + toast appears
- Toast shows ETA and dismisses correctly
