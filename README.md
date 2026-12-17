# 📊 Admin Dashboard

A multilingual admin dashboard with role-based access, built with React, Vite and Supabase.

🔗 **[Live Demo](https://mehtiabdullahi.github.io/Dashboard-Admin-1/dashboard)** (the dashboard requires an admin account)

![Dashboard](./public/image/readme/Dashboard.png)

## ✨ Features

- Sign up and log in with Supabase Auth, with admin-only routes
- English, Persian and Arabic, with RTL layout support
- Light and dark themes
- Product and user data from Supabase
- Charts (Recharts) and a calendar (FullCalendar)
- Lazy-loaded pages and an offline alert

## 📄 Pages

Dashboard, Products, Favorites, Inbox, Order Lists, Product Stock, Pricing, Calendar, To-Do, Contact, Invoice, UI Elements, Team, Table, Users and Account Management.

## 🛠️ Tech Stack

| Area    | Tools                                               |
| ------- | --------------------------------------------------- |
| Core    | React 19, Vite, React Router                        |
| State   | Redux Toolkit                                       |
| Backend | Supabase (Auth, Database, Storage)                  |
| UI      | Material UI, Bootstrap, Tailwind CSS, Framer Motion |
| i18n    | i18next                                             |

## 🚀 Getting Started

You need Node.js 20.19+ and a [Supabase](https://supabase.com) project.

```bash
git clone https://github.com/MehtiAbdullahi/Dashboard-Admin-1.git
cd Dashboard-Admin-1
npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

The app expects these in your Supabase project:

- Tables: `profiles`, `dashboard_products`
- Storage buckets: `product-images`, `users-image`
- A user with the `admin` role in `profiles`

```bash
npm run dev
```

## 📦 Deployment

```bash
npm run deploy
```

Builds the app and publishes it to GitHub Pages.

## 👨‍💻 Developer

**Mehti Abdullahi** — [@MehtiAbdullahi](https://github.com/MehtiAbdullahi)
