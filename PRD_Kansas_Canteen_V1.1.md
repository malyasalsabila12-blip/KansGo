# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Project: FIB UI Canteen (Kansas) Information & Menu Catalog
**Version:** 1.3 (Integrated Hand-Drawn Denah)  
**Status:** Approved  
**Last Updated:** December 12, 2026

---

## 1. Overview & Background
### 1.1 Problem Statement
The FIB UI Canteen (widely known as Kansas) is a high-traffic culinary hub. During peak class transitions (11:30 AM – 1:30 PM), overcrowding occurs because visitors lack information on menu availability, pricing, and serving speeds, leading to "decision paralysis" at the stall front and increased queue times.

### 1.2 Product Objectives
- **Information Transparency:** Provide menus and prices before the user arrives.
- **Queue Reduction:** Use "Serving Speed" indicators to redirect users to faster stalls.
- **Decision Support:** Help "Sat-Set" students choose meals in under 60 seconds with a "Cozy & Tactile" interface.
- **Accurate Localization:** Map stall locations according to the official hand-drawn denah for better spatial recognition.

---

## 2. Target User Personas
1.  **The "Sat-Set" Student:** Has <15 mins between classes. Priority: Serving speed.
2.  **The "Hemat" Student:** Budget-conscious. Priority: Filling meals < IDR 15,000.
3.  **The "Mapel" (Facultas Lain) Visitor:** Unfamiliar with Kansas layout. Priority: Signature menus and map navigation.

---

## 3. Scope
### 3.1 In-Scope (MVP)
- **Stall Directory:** List of all 80-100% active stalls with "Live Status" (Open/Closed).
- **Menu Catalog:** Real-time fuzzy search and category filters.
- **Smart Filters:** Filter by Price (<15k, 15-20k, >20k) and Speed (<5m, 5-10m, >10m).
- **Budget Gacha:** A "🎲 Don't Know What to Eat?" button that suggests 1 random menu item matching the budget.
- **Social Proof:** Sideways-scrolling TikTok/Instagram review carousels.
- **Interactive Floor Plan:** 2D Isometric/Animated map of stall locations.

---

## 4. Functional Requirements

| ID | Feature | Description | Priority |
| :--- | :--- | :--- | :--- |
| **F-01** | **Live Stall Cards** | Displays name, location, and status (Open/Closing Soon/Closed). Cards feature "Squishy" tactile feedback on press. | P0 |
| **F-02** | **Fuzzy Search** | Search bar that handles typos and synonyms (e.g., "Mie" vs "Bakmi"). | P0 |
| **F-03** | **Triage Filters** | Multi-select pills for Category, Price, and Speed using "Mint Sage" active states. | P0 |
| **F-04** | **Budget Gacha** | Gacha animation: Wobbling "Tudung Saji" pops open with gold-star confetti to reveal 1 menu item. | P1 |
| **F-05** | **Social Snippets** | 9:16 vertical card carousel for TikTok/Maps reviews with creator labels. | P1 |
| **F-06** | **Animated Floor Plan** | Illustrated map with pulsing "Hotspots" for active stalls and golden-hour lighting effects. | P2 |

---

## 5. Visual Identity & UI/UX (60-30-10 Rule)
### 5.1 Color Palette
- **60% Dominant:** Warm Cream (`#FAF8F2`) & Soft Ivory (`#FFFFFF`) — Keeps the UI clean and food photos fresh.
- **30% Secondary:** Sage Green (`#7D9B76`), Mint Sage (`#EBF1E8`), & Forest Ink (`#243727`) — Used for headers, active filters, and primary text.
- **10% Accent:** Warm Gold (`#E0A12B`) & Soft Honey (`#FDF3DC`) — For "CTA" buttons (Gacha), Best Seller badges, and star icons.
- **Status Colors:** Leaf Green (Fast < 5m), Amber (Moderate), Terracotta Red (Busy/Closed).

### 5.2 Typography & Style
- **Headings:** *Fredoka* or *Plus Jakarta Sans* (SemiBold/Bold) — Friendly, rounded, and modern "FIB Student" vibe.
- **Body & Pricing:** *DM Sans* or *Inter* — Sharp legibility for price lists and time estimates.
- **Tactile Elements:** 16px rounded corners, 1.5px sage borders, and a 3px offset solid bottom shadow for a "squishy" button feel.

---

## 6. Page-Specific Design Guidelines
### 6.1 Home Page
- **Hero Banner:** Illustrated FIB Canteen atmosphere with subtle moving elements (leaves/sunlight).
- **Search & Quick Filters:** Prominent search bar with pill-shaped category buttons.
- **Stall Directory Grid:** Vertical scrolling list of stalls with "Speed" badges.

### 6.2 Stall Detail & Reviews
- **Most Popular (Best Seller):** Horizontal carousel with Gold borders to catch attention.
- **Social Proof:** Vertical 9:16 review cards with a "Watch on TikTok" link against a light sage background (`#EEF3EC`).

---

## 7. Animation & Micro-Interactions
- **The Gacha Wobble:** The Budget Gacha button triggers a 1s bowl-wobble animation before revealing the result.
- **The Pulsing Map:** Interactive floor plan uses pulsing hotspots on stalls that are currently "Quiet."
- **Bouncy Cards:** Menu cards lift upward (`translateY(-4px)`) with a springy transition when touched.

---

## 8. Data Schema

### 8.1 Warung (Stall)
- `id`: UUID
- `name`: String
- `location_slot`: String (e.g., "A1")
- `avg_speed`: Enum (Fast, Medium, Slow)
- `status`: Derived from `hours`
- `image_url`: String (WebP)

### 8.2 Menu Item
- `id`: UUID
- `stall_id`: Reference
- `name`: String
- `category`: Enum (Rice, Noodles, Snack, Drink)
- `price`: Integer
- `is_signature`: Boolean
- `tags`: Array (Pedas, Hemat, Vegetarian)

---

## 9. Success Metrics
- **Decision Speed:** Average time from landing to "Menu Detail" < 45 seconds.
- **Gacha Engagement:** % of users using the Budget Gacha to decide their meal.
- **Mobile Performance:** First Contentful Paint (FCP) < 2.5s on 4G connection.
