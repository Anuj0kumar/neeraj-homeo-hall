# Neeraj Homeo Hall — Homeopathic Medical Shop Web App

A modern, mobile-friendly web application for **Neeraj Homeo Hall** (`Shop No 2, Bankata, near Janta Inter College, Deoria, Gaura, Uttar Pradesh 274704`), built with **React (Vite)**, **Tailwind CSS**, and **Lucide Icons**.

---

## Features

### Public Website (`/`)
- **Sticky Navigation Bar** with shop name, section links (`Home`, `Licence & Pharmacist`, `Weekly Stock`, `Contact`), and a subtle `Admin Panel` link.
- **Hero Section** featuring the *Licensed Homeopathic Pharmacy* badge, full address, opening hours, Call & WhatsApp quick buttons (editable from Admin Panel), and live stock snapshot.
- **Compliance & Licence Section** displaying Licence Number, Type, Valid From/To, Issuing Authority, and a modal preview of the uploaded Form 20-C licence image.
- **Registered Pharmacist Card** displaying photograph, full name, qualification, registration number, experience, bio, and contact details.
- **Weekly Stock Information**:
  - Week label & Last Updated date.
  - Real-time search across medicine name, generic name, potency/form, brand, and manufacturer.
  - Filters by **Brand/Manufacturer** and **Stock Status** (`In Stock`, `Low Stock`, `Out of Stock`).
  - Responsive **table view on desktop** and **card layout on mobile**.
  - **Hospital Pharmacy Toggle** (*Show Hospital Pharmacy Columns: Generic Name, PTR & PTC*) to reveal composition, Price to Retailer (PTR), and Price to Consumer (PTC).
  - **Print** (with formatted A4 landscape shop header) and **Export CSV** (with `Neeraj Homeo Hall` and full address header).
- **Contact & Footer** with full address and a **Get Directions** Google Maps search link.

### Admin Panel (`/admin`)
- Protected by a simple demo login gate (`admin` / `admin123`, displayed on the login screen for testing).
- **4 Management Tabs**:
  1. **Manage Weekly Stock**: Add, edit, delete medicines, quick-toggle stock status, update week label & last updated date, download CSV template, and bulk **Import CSV** (replace or append).
  2. **Manage Licence Details**: Edit licence metadata and upload/preview a scanned licence image (auto-compressed and stored as base64 in `localStorage`).
  3. **Manage Pharmacist Info**: Edit credentials, bio, contact info, and upload/preview pharmacist photo.
  4. **Manage Shop Info**: Edit shop name, tagline, address, phone/WhatsApp number, email, and opening hours.

---

## Getting Started Locally

### Prerequisites
- Node.js 18+ (recommended 20+ or 22+)
- npm

### Installation & Run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build
```bash
npm run build
npm run preview
```

---

## Updating Admin Credentials

By default, the MVP uses demo credentials defined in `src/services/storage.js`:
- **Username**: `admin`
- **Password**: `admin123`

You can change them in **two ways**:

1. **Environment variables** (recommended for quick deployments — create a `.env` file or set them in Vercel Project Settings):
   ```env
   VITE_ADMIN_USER=your_username
   VITE_ADMIN_PASS=your_strong_password
   ```
2. **Direct edit** in `src/services/storage.js` inside `ADMIN_CREDENTIALS`.

> **Security Note:** Client-side authentication stored in browser JavaScript is suitable only for MVP/demo use. Before handling sensitive real-world records in production, connect a proper backend auth provider (such as **Supabase Auth** or **Firebase Auth**).

---

## Data Layer & Migrating to Supabase / Firebase

All reads and writes go through **`src/services/storage.js`**, backed by `localStorage`.

To swap `localStorage` for **Supabase** or **Firebase**:
1. Create tables/collections for `shop_info`, `licence_info`, `pharmacist_info`, `stock_meta`, and `medicines`.
2. Replace the `safeRead` / `safeWrite` calls inside `storageService` methods (`getShopInfo`, `saveShopInfo`, `getMedicines`, `addMedicine`, `updateMedicine`, `deleteMedicine`, `bulkImportMedicines`, etc.) with your backend SDK calls.
3. Upload licence & pharmacist images to Supabase Storage / Firebase Storage instead of base64 strings.

---

## Deploying to Vercel

This project includes a `vercel.json` file configured for SPA client-side routing (`/` and `/admin`).

### Option 1: GitHub + Vercel Dashboard
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. *(Optional)* Add `VITE_ADMIN_USER` and `VITE_ADMIN_PASS` under **Environment Variables**.
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts to deploy directly from your terminal.
