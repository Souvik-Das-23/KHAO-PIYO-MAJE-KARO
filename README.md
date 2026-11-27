# KHAO PIYO MAJE KARO 👑🍽️

> **A Royal Awadhi & Mughal Culinary Experience**  
> *All Rights Reserved © 2026 Anabhay Ventures. All rights reserved.*

---

## 📖 Overview

**KHAO PIYO MAJE KARO** is a premium, modern, and fully responsive restaurant web application built with React, Vite, Tailwind CSS, Framer Motion, and React Router. The application delivers an authentic regal Awadhi dining experience, featuring warm ivory surfaces, charcoal typography, terracotta accents, and saffron highlights.

It integrates a full-scale customer dining frontend with a comprehensive backend management console for operations, orders, kitchen display, floor plan seating, inventory recipes, suppliers, financial overheads, and customer loyalty.

---

## ✨ Features & Architecture

### 👑 1. Customer Dining Experience
- **Regal Homepage**: Heritage brand storytelling, Master Chef curations, ambiance gallery, guest testimonials, and reservation banners.
- **Interactive Royal Menu (`/menu`)**: 25+ Awadhi and Mughlai delicacies across 8 categories with live autocomplete search, dietary filters (Veg / Non-Veg / Bestseller), and multi-criteria sorting.
- **Dynamic Food Details (`/menu/:id`)**: Custom portion sizing, checkable royal add-ons, spice level customization, live price computation, and pairing recommendations.
- **Shopping Cart & Checkout (`/cart`, `/checkout`)**: Service style selection (Royal Carriage Delivery vs. Palace Takeaway), coupon engine (`SHAHI20`, `FIRST100`, `ROYALFEST`), dynamic GST/packaging breakdown, and simulated payment methods (UPI, Card, COD).
- **Interactive Order Tracking (`/track-order/:orderId`)**: 5-stage live progression (*Order Placed, Preparing Your Food, Ready for Pickup, Out for Delivery, Delivered*) with temperature van courier details.
- **Table Reservation (`/reservations`, `/reservation`)**: Bespoke table booking with date picker, 10 time slots, cover count (1-10 guests), occasion selector, dietary notes, and self-service booking cancellations.
- **Customer Account & Dashboard (`/profile`)**:
  - **Banquet Orders**: Comprehensive order history and order tracking.
  - **Shahi Loyalty Rewards (`/profile/rewards`)**: Points ledger, VIP tier progression (*Shahi Patron, Nawabi Connoisseur, Maharaja Elite*), and voucher redemption.
  - **Patron Reviews (`/profile/reviews`)**: Dish-specific appraisals, 1–5 star ratings, and verified Khansama replies.
  - **Saved Addresses & Favorites**: One-click address selection and favorites drawer.

---

### 🛡️ 2. Admin Management Console (`/admin`)
- **Executive SaaS Dashboard (`/admin/dashboard`)**: Dynamic KPI cards (Revenue, Orders, Customers, AOV, Pending), 4 interactive Recharts charts, and date range filters.
- **Order Management (`/admin/orders`)**: Live order status transitions (*Pending, Confirmed, Preparing, Ready, Out for Delivery, Delivered, Cancelled*), cancellation reason logging, and printable thermal receipt slips (`window.print()`).
- **Kitchen Display System - KDS (`/admin/kitchen`)**: High-contrast tablet display, live elapsed timers with >20 min urgency alerts, and instant *Start Preparing* & *Mark Ready* actions.
- **Menu Management (`/admin/menu`)**: Full CRUD catalog editor, preset photography selector, veg/non-veg tags, bestseller/chef special flags, and real-time *In Stock / Sold Out* availability toggle.
- **Pantry & Raw Inventory (`/admin/inventory`)**: Ingredient-level stock tracking, automated recipe-to-ingredient single deduction on kitchen preparation, restock/wastage adjustments, and audit trail.
- **Suppliers Guild (`/admin/suppliers`)**: Farm partnerships, spice guild directories, contact information, balance due ledgers, and payment recording.
- **Purchase Orders (`/admin/purchases`)**: Multi-line raw procurement orders, 5% GST calculation, and automatic inventory stock-in upon receipt.
- **Expenditures & Overhead (`/admin/expenses`)**: Categorization into Regular Overheads (rent, payroll, utilities, LPG) and Extra Incidentals (repairs, emergency transport, sanitation).
- **Floor Plan & Table Seating (`/admin/tables`)**: Visual seat layout across 4 dining halls, live occupancy statuses (*Available, Occupied, Reserved*), covers capacities, and active order ticket linking.
- **Reservations Console (`/admin/reservations`)**: Booking approval, status progressions, and double-booking conflict prevention.
- **Customer CRM (`/admin/customers`)**: Automatic RFM customer segmentation (*VIP, Regular, New, Inactive*), lifetime spend analytics, and dining preference notes.
- **Loyalty Program Management (`/admin/loyalty`)**: Rule engine configuration (earn rate, burn rate, minimum redemption threshold) and lifetime points auditing.
- **Offers & Promo Engine (`/admin/offers`)**: Create percentage/flat coupons, enforce minimum spend caps, expiration dates, usage limits, and first-order validation.
- **Review Moderation (`/admin/reviews`)**: Approve, hide, or reject guest reviews, and publish official restaurant responses.

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts & Data Visualization**: Recharts
- **Routing**: React Router DOM (v6)
- **State Management**: React Context API + LocalStorage persistence

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/anabhayventures/khao-piyo-maje-karo.git
   cd khao-piyo-maje-karo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

---

## 🔐 Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Customer / Royal Patron** | `guest@royaldining.com` | `RoyalFeast2026` |
| **Admin / Palace Management** | `admin@khaopiyo.com` | `RoyalAdmin2026` |

*(A quick demo role-switcher is also available in the top right user menu).*

---

## 📜 Legal & Copyright

**All Rights Reserved.**

This software, design assets, and culinary brand identity are proprietary to **Anabhay Ventures**. Unauthorized copying, modification, distribution, or reproduction of any part of this project, in whole or in part, via any medium, is strictly prohibited without prior written permission from **Anabhay Ventures**.

**Copyright © 2026 Anabhay Ventures. All rights reserved.**
