# Case Study: SEREVA — Luxury Resort & Spa

- **Category:** Luxury Hospitality Website & Hotel Reservation Experience
- **Classification:** Self-Initiated Concept Project
- **Proposed Portfolio Route:** `/work/sereva-resort`
- **Agency:** FortPixel (`https://fortpixel.com/`)

## Creative Direction
SEREVA pairs editorial serif typography (`Cormorant Garamond`) with a restrained palette of Deep Teal (`#073C3D`), Midnight Blue (`#09232D`), Warm Ivory (`#F7F5EE`), and Champagne Gold (`#D5B373`). The layout alternates between immersive dark coastal sections and sunlit editorial ivory compositions.

## Technical Highlights
- Static Next.js App Router export (`./out`) for Cloudflare Workers Static Assets.
- Deterministic illustrative availability engine with check-in inclusive / check-out exclusive logic.
- Integer-cent nightly rate calculator with weekend, seasonal, and promotional rules.
- Authorized iframe embedding via `Content-Security-Policy: frame-ancestors 'self' https://fortpixel.com https://www.fortpixel.com;`.
