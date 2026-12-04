# AGENTS.md — Naija ORGANICS Storefront Prototype

Instructions and guardrails for AI coding agents working in this repository.

---

## 1. Project Overview
- **Project:** Responsive Shopify Online Store 2.0 storefront & Product Detail Page (PDP) prototype for **Naija ORGANICS** (*"Where Nature Meets Nurture"*).
- **Stack:** React 19, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React (`lucide-react`).
- **Entry Points:**
  - [index.html](index.html) — Google Fonts (`Cormorant Garamond`, `Poppins`) and root mount
  - [src/index.css](src/index.css) — Tailwind `@theme` brand tokens, `.btn-shimmer`, `.drawer-scroll`, and `.jdgm-*` Judge.me theme overrides
  - [src/App.jsx](src/App.jsx) — View switcher (`pdp` default | `home`), global cart drawer, and modal state

---

## 2. Commands & Windows Environment Notes
- On Windows PowerShell, `npm.ps1` may be blocked by execution policy; use `npm.cmd` / `npx.cmd`:
  - Install dependencies: `npm.cmd install`
  - Local dev server: `npm.cmd run dev`
  - Production build (required verification after edits): `npm.cmd run build`
  - Preview production bundle: `npm.cmd run preview`

---

## 3. Non-Negotiable Brand & UI Rules
1. **Color Discipline:** Use only approved brand tokens defined in [src/index.css](src/index.css):
   - Primary: Forest Green (`#4a6d52`), Rich Brown (`#8d7c68`)
   - Surfaces & Accents: Chalk Pastel (`#fbf9eb`), Choco Beige (`#eae2da`), Mint Green (`#e4ebdb`), Faint Orange (`#dbb489`)
   - Text: Deep Ink (`#1f2421`) on light surfaces, Crisp White (`#ffffff`) / Chalk Pastel (`#fbf9eb`) on dark/Forest Green surfaces.
2. **Logo Integrity:** Always render the logo via `NaijaLogo` in [src/components/BrandAssets.jsx](src/components/BrandAssets.jsx). Never crop, outline, change font styling, or place it on busy backgrounds.
3. **Pricing & Badge Rule:**
   - **Single SKUs / Base Bottles:** NEVER display `"Sale"` badges, artificial discounts, or slashed `compareAtPrice` values. Single items use only `"Bestseller"` or `"COSMOS Organic"` tags (or no badge on PDP pack tiles).
   - **Multi-Packs / Bundles:** Bundle savings (`compareAtPrice`, `"Save X% Combo"`) are strictly reserved for multi-pack combos and ritual sets.
4. **Icons & Media:**
   - Never use emojis as UI icons; use `lucide-react` icons or crisp inline SVGs.
   - Product and editorial images live in `public/images/` and are referenced as `/images/<filename>.jpg`.
5. **Accessibility & Motion:**
   - Keep `cursor-pointer` on interactive controls, `aria-label` on icon buttons, and respect `@media (prefers-reduced-motion: reduce)` in [src/index.css](src/index.css).

---

## 4. Architecture & File Conventions
- **`src/sections/`**: Modular page sections mapping 1:1 to Shopify Online Store 2.0 `.liquid` sections and snippets (documented in [SHOPIFY_SECTION_MAP.md](SHOPIFY_SECTION_MAP.md)).
- **`src/components/`**: Shared brand assets (`BrandAssets.jsx`), policy/account modals (`InfoModals.jsx`), and secondary SKU quick-view (`ProductDetailModal.jsx`).
- **`src/data/`**:
  - [src/data/storeData.js](src/data/storeData.js): Global brand info, navigation/mega-menu, categories, 8-SKU catalog, combo bundles, active offer codes, and 7 policy pages.
  - [src/data/pdpData.js](src/data/pdpData.js): Showcase PDP data for *Oudh & Green Tea Organic Body Wash* (gallery slides, pack variants, accordions, reviews, rating breakdown).
- **Do Not Modify `Resources/`:** Contains source reference PDFs (`Naija Organic Brand Guideline 2024.pdf`, `Shopify Store – Frontend Development SOW.pdf`).

---

## 5. Verification Checklist Before Finishing Tasks
- Run `npm.cmd run build` and confirm exit code `0` with zero missing imports or CSS errors.
- Update [SHOPIFY_SECTION_MAP.md](SHOPIFY_SECTION_MAP.md) if adding, removing, or renaming sections in `src/sections/`.
- Verify responsive behavior for both mobile (`375px–430px`) and desktop (`1024px+`), ensuring sticky bottom bars on mobile do not overlap footer controls.
