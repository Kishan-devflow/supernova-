# 🛍️ ShopNova — Premium E-Commerce Platform

> Built according to the **ShopNova Corporate/Modern Design System** specification. Featuring high-definition glassmorphism, responsive 12-column layouts, live search filtering, top-layer quick view popovers, slide-over cart drawer with free shipping progress bar, promo code validation, multi-step express checkout, and multi-currency formatting.

---

## 🎨 Design System Implementation Highlights

- **Design Aesthetic**: Corporate/Modern Minimalism with high-definition clarity.
- **Color Palette**:
  - **Primary Indigo**: `#3525cd` / `#4f46e5`
  - **Secondary Emerald**: `#006c49` (In Stock & Success)
  - **Tertiary Rose**: `#95002b` / `#bf0f3c` (Discounts & Highlights)
  - **Surface & Canvas**: Slate `#f8f9ff` & Crisp White `#ffffff`
- **Typography System**:
  - Headings: **Manrope** (Geometric display, weight 700 & 800)
  - Body & UI: **Inter** (14px/16px/18px baseline grid)
- **Shadows & Elevation**: Ambient primary-tinted low-opacity blurs (`0px 4px 12px rgba(79, 70, 229, 0.05)`)
- **Radii**: 12px for input/buttons, 20px for product containers/modals, Pill (9999px) for badges.
- **Navigation Bar**: Sticky header with `backdrop-filter: blur(12px)`.

---

## 📁 Project Structure

```
shopnova/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky glassmorphism header & search
│   │   ├── HeroBanner.jsx       # Promotional display & quick metrics
│   │   ├── CategoryFilter.jsx   # Interactive pill category filter & sort
│   │   ├── ProductCard.jsx      # Product card with level 2 shadow & inner stroke
│   │   ├── ProductGrid.jsx      # 12-column responsive layout
│   │   ├── QuickViewModal.jsx   # Detailed product popover dialog
│   │   ├── CartDrawer.jsx       # Slide-over cart & free shipping tracker
│   │   ├── CheckoutModal.jsx     # 3-step express checkout & order tracking receipt
│   │   ├── WishlistDrawer.jsx   # Saved items manager
│   │   ├── Toast.jsx            # Dynamic action notification system
│   │   └── Footer.jsx           # Multi-column footer & newsletter form
│   ├── context/
│   │   └── ShopContext.jsx      # Central state container (Cart, Wishlist, Currency, Filter)
│   ├── data/
│   │   └── products.js          # Catalog dataset with specs, ratings & variants
│   ├── styles/
│   │   ├── tokens.css           # CSS design variables
│   │   └── main.css             # Resets, animations & global layout
│   ├── App.jsx                  # Main shell
│   └── main.jsx                 # React root entry
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## 🚀 Running Locally

```bash
# 1. Navigate to project directory
cd C:\Users\Spandana\.gemini\antigravity\scratch\shopnova

# 2. Start Vite development server
npm run dev
```

---

## 📦 Pushing to GitHub & Hosting

To push this project to GitHub and host it on **Vercel** or **Netlify**:

### Step 1: Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: ShopNova e-commerce application"
```

### Step 2: Push to GitHub
1. Create a new empty repository on GitHub (e.g. `shopnova-app`).
2. Run the following commands in your terminal:
```bash
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/shopnova-app.git
git branch -M main
git push -u origin main
```

### Step 3: Hosting on Vercel / Netlify
- **Vercel**: Import the GitHub repo at [vercel.com/new](https://vercel.com/new). Framework preset: `Vite`. Build command: `npm run build`. Output directory: `dist`.
- **Netlify**: Connect your GitHub repo at [app.netlify.com](https://app.netlify.com). Publish directory: `dist`.
