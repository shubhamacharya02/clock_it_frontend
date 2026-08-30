<div align="center">
  <img src="public/logo.png" alt="Clock-It Logo" width="160" />
  
  # ⏰ Clock-It Frontend

  **Recipes that shop themselves.**  
  *Transform any dish name, food photo, web URL, or YouTube video transcript into live stock ingredients delivered in under 28 minutes.*

  [![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![React Router](https://img.shields.io/badge/React_Router-v7.0-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
</div>

---

## 🌟 Overview

**Clock-It** is an ultra-fast Recipe-to-Commerce platform. Instead of spending time manually searching for recipes, extracting ingredients, creating grocery lists, and matching supermarket stock, **Clock-It** automates the entire journey in seconds:

1. **Import Any Recipe**: Enter a dish name, upload a food photo, paste a blog URL, or insert a YouTube video link.
2. **AI Technique & Extraction**: GCP Vertex AI extracts structured step-by-step techniques and precise ingredient lists.
3. **Live Inventory Match**: Matches extracted ingredients against real-time supermarket stock with unit prices, quantity controls, and smart AI substitution recommendations.
4. **1-Click Checkout**: Place your order instantly and track express 28-minute delivery.

---

## ✨ Key Features

### 🔍 1. Multi-Source Recipe Import
- **🔍 Dish Name Search**: Enter short queries (e.g. *Butter Chicken*, *Biryani*, *Pasta Arrabbiata*).
- **📸 Vision AI Photo Import**: Drag and drop any food photo or camera roll snap for multimodal Vision AI analysis.
- **🔗 Web Recipe Scraper**: Import recipes from any cooking website or culinary blog link.
- **▶️ YouTube Transcript Extraction**: Parses YouTube video transcripts to extract exact ingredients and instructions.

### 🛒 2. Real-Time Live Stock Inventory Match
- Matches extracted ingredients directly against FastAPI + PostgreSQL live database stock (`/recipes/{id}/products`).
- Displays item stock status badges: `In Stock`, `AI Alternative`, `Out of Stock`.
- Dynamic quantity buttons (+/-) with live total calculations in ₹.

### ⚡ 3. 1-Click Instant Checkout
- Express order confirmation page eliminating cumbersome form inputs.
- Summarizes order items, subtotals, express delivery fees (₹29), and total amounts.
- Single-click order placement (`POST /api/v1/orders`).

### ⏱️ 4. Live 28-Minute Order Tracking
- Active order notification toast attached to header/bottom navigation.
- Real-time order status tracking with a 28-minute countdown timer.

### 🔐 5. Frictionless Authentication & State Rehydration
- Integrated JWT Bearer token authentication with local storage sync.
- Silent session rehydration (`GET /auth/me`) preventing UI flickering or unexpected login redirects on page refresh.

---

## 🗺️ Page Routing System (`react-router-dom`)

The application is structured around a clean, explicit Page Routing architecture:

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | [`LandingPage.tsx`](src/pages/LandingPage.tsx) | Main marketing page with Hero banner, How It Works timeline, and Contact section. |
| `/login` & `/signup` | [`LoginPage.tsx`](src/pages/LoginPage.tsx) | Auth page with smooth toggle between Login and Sign Up. |
| `/dashboard` | [`DashboardPage.tsx`](src/pages/DashboardPage.tsx) | Main user app home page with 4 interactive search mode tabs. |
| `/recipe` | [`RecipePage.tsx`](src/pages/RecipePage.tsx) | Formatted recipe guide page displaying headings, subheadings, and extracted ingredients grid. |
| `/inventory` | [`InventoryPage.tsx`](src/pages/InventoryPage.tsx) | Live stock inventory matching page with quantity selectors and sticky bottom checkout bar. |
| `/checkout` | [`CheckoutPage.tsx`](src/pages/CheckoutPage.tsx) | Streamlined 1-Click order confirmation and checkout page. |

---

## 🎨 Design System & Aesthetics

- **Color Tokens**:
  - **Primary Brand Green**: `#4aa93c` (Used for primary CTAs, active badges, and brand highlights)
  - **Accent Soft Pink**: `#ff7b90` (Used for secondary accents and eye-catching tags)
  - **Background**: Light warm background `#faf8f4` with clean card surface white `#ffffff`
- **Typography**: Google Fonts Inter & Outfit with display headings and responsive font clamping.
- **Mobile First**: 100% responsive layouts tailored for 50%+ mobile screen usage.

---

## 🛠️ Tech Stack & Dependencies

- **Frontend Core**: React 19, TypeScript 5.7
- **Build Tool**: Vite 8 with `@vitejs/plugin-react`
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite`
- **Routing**: `react-router-dom` v7
- **Formatting & Code Quality**: oxfmt

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **pnpm / npm**: `v8.0.0` or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/shubhamacharya02/clock_it_frontend.git
   cd clock_it_frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api/v1
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:8443](http://localhost:8443) or [http://localhost:5173](http://localhost:5173) in your browser.

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🔌 API Integration

The frontend seamlessly connects to the **Clock-It FastAPI Backend** running at `http://localhost:8000/api/v1`:

- **Auth**: `POST /auth/login`, `POST /auth/signup`, `GET /auth/me`
- **Recipes**: `POST /recipes/process-text`, `POST /recipes/process-image`, `POST /recipes/process-url`, `POST /recipes/process-video`
- **Products**: `POST /recipes/{id}/products`
- **Cart**: `GET /cart`, `POST /cart/items`, `PATCH /cart/items/{id}`, `DELETE /cart/items/{id}`
- **Orders**: `POST /orders`, `GET /orders`

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  <sub>Built with ❤️ by the Clock-It Team</sub>
</div>
