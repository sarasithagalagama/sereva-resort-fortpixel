# SEREVA — Luxury Resort & Spa

> **Somewhere beyond the ordinary.**  
> *A place to pause. A world to discover.*

An independent luxury hospitality website concept and interactive hotel reservation experience **Designed & Developed by [FortPixel](https://fortpixel.com/)**.

Production destination: `https://sereva.fortpixel.com/`

---

## Project Overview

SEREVA demonstrates FortPixel's capabilities in luxury hospitality digital direction, accommodation management, deterministic availability logic, integer-cent nightly rate calculation, and multi-step reservation workflows.

> **Concept-Project Disclosure:** SEREVA is a self-initiated portfolio concept. All accommodation names, inventory, nightly rates, and reservation previews are illustrative. No real hotel reservations or payments are processed.

---

## Brand Identity & Design System

- **Deep Teal:** `#073C3D`
- **Midnight Blue:** `#09232D`
- **Dark Teal:** `#052D2F`
- **Champagne Gold:** `#D5B373`
- **Pale Champagne:** `#E8D9B9`
- **Warm Ivory:** `#F7F5EE`
- **Primary Text:** `#172B2C`
- **Secondary Text:** `#657370`
- **Display Typography:** `Cormorant Garamond`
- **Body Typography:** `Manrope`

---

## Technology Stack

- **Framework:** Next.js App Router (`output: "export"`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand (with `localStorage` persistence for non-sensitive `My Stay` selections)
- **Icons:** Lucide React
- **Hosting:** Cloudflare Workers Static Assets (`./out`)

---

## Core Engines

1. **Deterministic Availability Engine (`src/lib/availability.ts`):**
   - Check-in inclusive, check-out exclusive date range evaluation.
   - Multi-room adult, child, and total occupancy validation.
   - Minimum stay enforcement and deterministic illustrative unit inventory.
2. **Nightly Rate Calculator (`src/lib/pricing.ts`):**
   - Integer-cent currency arithmetic.
   - Per-night evaluation supporting base rates, weekend multipliers (Fri/Sat), seasonal multipliers, room quantity, optional additions, and promotional discounts.
3. **6-Step Reservation Workflow (`/booking` & `/booking-confirmation`):**
   - Step 01 Your Stay → Step 02 Choose Accommodation → Step 03 Personalize Your Stay → Step 04 Guest Details (with *Use Sample Details*, no PII persisted) → Step 05 Review → Step 06 Reservation Preview Confirmation.
4. **My Stay Planner (`/my-stay`):**
   - Local stay-planning dashboard with saved reservation previews, daily itinerary notes, and print-ready summary.

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Cloudflare Static Export

```bash
npm run build
```

This generates the static `./out` directory configured in `wrangler.jsonc` for Cloudflare Workers Static Assets, with `public/_headers` enabling authorized iframe embedding on `https://fortpixel.com`.
