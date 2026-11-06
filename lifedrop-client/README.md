# 🩸 LifeDrop — Blood Donation Management Platform

<div align="center">

<img src="./public/lifedrop.png" alt="LifeDrop Banner" width="200" />

**A full-stack blood donation platform that connects voluntary donors with patients in need — across every district of Bangladesh.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-c6414c?style=for-the-badge&logo=netlify)](https://lifedrop-donation.netlify.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)

</div>

---

## 📌 Project Overview

**LifeDrop** is a production-ready blood donation management system built with React 19 and a Node.js/Express backend. It enables donors to register, patients or relatives to post blood requests, and admins/volunteers to manage the entire ecosystem from a role-based dashboard.

The platform solves a real-world problem: **people die waiting for blood that exists — it just cannot be found in time.** LifeDrop eliminates that gap with a fast, clean, and fully accessible interface.

> 🏆 Built as a full-stack capstone project to demonstrate production-level frontend architecture, authentication, role-based access control, payment integration, and UI/UX design skills.

---

## 🌐 Live Links

| Resource             | URL                                                                      |
| -------------------- | ------------------------------------------------------------------------ |
| 🔴 Live Site         | [https://lifedrop-donation.netlify.app/](https://lifedrop-donation.netlify.app/)    |
| 📦 Client Repository | [github.com/suronjit02/LifeDrop](https://github.com/suronjit02/LifeDrop) |
| 🎯 Demo Account      | Email: `donor@gmail.com` / Password: `donorPass1`                        |

---

## ✨ Key Features

### 🔐 Authentication & Authorization

- Email/password registration and login via **Firebase Authentication**
- Firebase ID token attached to every API request via **Axios interceptors**
- **Three role levels** with fully protected routes:
  - `donor` — can create, manage, and track their own donation requests
  - `volunteer` — can view and manage all requests across the system
  - `admin` — full control: all requests + user management + role assignment
- Blocked users are automatically redirected on any route access

### 🏠 Public Pages

- **Home** — animated hero, live impact stats with count-up animation, mission section, why donate cards, donor stories, how it works, and a contact form
- **Search Donors** — filter by blood group, division, district, and upazila with live results shown as cards
- **Donation Requests** — public list of all pending requests with blood group badges and view details
- **Donate** — Stripe-powered financial donation with preset amounts, impact preview, and success/failure pages
- **About, FAQ, Charity, Terms & Conditions** — fully designed informational pages

### 📊 Role-Based Dashboard

| Feature                            | Donor | Volunteer | Admin |
| ---------------------------------- | :---: | :-------: | :---: |
| Dashboard Home (stats + welcome)   |  ✅   |    ✅     |  ✅   |
| Create Donation Request            |  ✅   |     —     |   —   |
| My Requests (paginated + filtered) |  ✅   |     —     |   —   |
| All Requests Management            |   —   |    ✅     |  ✅   |
| All Users Management               |   —   |     —     |  ✅   |
| Edit Profile                       |  ✅   |    ✅     |  ✅   |

### 💳 Payment Integration

- **Stripe Checkout** integration for financial donations
- Server-side session creation via `/create-payment-checkout`
- Payment verification via `/verify-payment?session_id=...`
- Dedicated success and failure pages with contextual UI

### 🎨 UI/UX Design

- Consistent design system: primary `#c6414c` (red) + secondary `#05b4cd` (teal)
- **Framer Motion** animations — scroll-triggered, staggered, and hover effects across all pages
- Fully responsive — mobile-first with collapsible sidebar on dashboard
- DaisyUI component foundation with heavy Tailwind customization
- Accessible inputs, labels, focus states, and ARIA attributes

---

## 🛠️ Tech Stack

### Frontend

| Technology         | Version | Purpose                       |
| ------------------ | ------- | ----------------------------- |
| **React**          | 19.2    | UI library                    |
| **Vite**           | 7.2     | Build tool & dev server       |
| **React Router**   | 7.10    | Client-side routing           |
| **Tailwind CSS**   | 4.1     | Utility-first styling         |
| **DaisyUI**        | 5.5     | Component library             |
| **Framer Motion**  | 14.0    | Animations                    |
| **Axios**          | 1.13    | HTTP client with interceptors |
| **Firebase**       | 12.6    | Authentication                |
| **React Toastify** | 11.0    | Notifications                 |
| **React Icons**    | 5.5     | Icon library                  |

### Backend _(separate repository)_

| Technology             | Purpose               |
| ---------------------- | --------------------- |
| **Node.js + Express**  | REST API server       |
| **MongoDB + Mongoose** | Database              |
| **Firebase Admin SDK** | Token verification    |
| **Stripe**             | Payment processing    |
| **ImgBB API**          | Profile photo hosting |

---

## 🏗️ Project Architecture

```
lifedrop-client/
├── public/
│   ├── hero.jpg              # Hero background image
│   ├── donate.png            # Illustration asset
│   ├── lifedrop.png          # Brand logo
│   ├── division.json         # Bangladesh divisions data
│   ├── district.json         # Bangladesh districts data
│   └── upazila.json          # Bangladesh upazilas data
│
└── src/
    ├── components/
    │   ├── home/             # 7 home page sections
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── Loader.jsx
    │   └── PaymentSuccess.jsx
    │
    ├── dashboard/
    │   ├── dashboardComponent/
    │   │   ├── Aside.jsx           # Sidebar navigation
    │   │   └── DashboardTopbar.jsx # Mobile topbar
    │   └── dashboardPage/
    │       ├── DashboardHome.jsx   # Role-aware home
    │       ├── DashboardProfile.jsx
    │       ├── MyRequests.jsx      # Paginated + filtered
    │       ├── CreateRequest.jsx
    │       ├── EditRequest.jsx
    │       ├── AllRequests.jsx     # Volunteer/Admin
    │       ├── AllUsers.jsx        # Admin only
    │       ├── DonationRequestDetails.jsx
    │       └── PublicAllRequest.jsx
    │
    ├── firebase/
    │   └── firebase.config.js
    │
    ├── hooks/
    │   └── useAxiosSecure.jsx    # Axios + Firebase token interceptor
    │
    ├── layouts/
    │   ├── MainLayout.jsx
    │   └── DashboardLayout.jsx
    │
    ├── pages/
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── about/
    │   ├── charity/
    │   ├── donate/
    │   ├── faq/
    │   ├── search-donor/
    │   └── terms-and-condition/
    │
    ├── provider/
    │   ├── AuthProvider.jsx          # Global auth context
    │   ├── PrivateRoutes.jsx         # Auth guard
    │   ├── AdminRouter.jsx           # Admin-only guard
    │   ├── DonorRouter.jsx           # Donor-only guard
    │   └── VolunteerAdminRouter.jsx  # Volunteer + Admin guard
    │
    └── routes/
        └── router.jsx
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase project
- MongoDB database
- Stripe account (for payment features)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/suronjit02/LifeDrop.git
cd LifeDrop/lifedrop-client

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local
```

### Environment Variables

Create a `.env.local` file in the root with the following:

```env
# Firebase
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Backend API
VITE_API_URL=http://localhost:5000

# ImgBB (for profile photo uploads)
VITE_Imgbb_ApiKey=your_imgbb_api_key
```

### Running the App

```bash
# Development
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

---

## 🔑 Core Implementation Highlights

### Secure Axios Interceptor

Every authenticated API call attaches a fresh Firebase ID token automatically:

```js
axiosSecure.interceptors.request.use(async (config) => {
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Role-Based Route Protection

Four layers of route guards — public, private (any logged-in user), donor-only, and volunteer/admin:

```jsx
// Admin-only route example
<AdminRouter>
  <AllUsers />
</AdminRouter>
```

### Framer Motion Scroll Animations

All home sections use `whileInView` with `once: true` so animations fire once on scroll entry:

```jsx
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.5, delay: i * 0.1 }}
>
```

### Live Count-Up Stats

Custom `useCountUp` hook with IntersectionObserver triggers the animation only when the section enters the viewport:

```js
function useCountUp(target, duration = 1800, trigger = true) {
  // Increments count from 0 → target only when trigger === true
}
```

---

## 📸 Screenshots

> _All pages are fully responsive and match the brand design system._

| Page                  | Description                                                        |
| --------------------- | ------------------------------------------------------------------ |
| **Home**              | Animated hero, live stats, mission, stories, how-it-works, contact |
| **Search Donors**     | Filter by blood group + location → card grid results               |
| **Donation Requests** | Public pending requests in a card grid                             |
| **Dashboard (Donor)** | Stats, quick links, recent request cards                           |
| **Dashboard (Admin)** | System stats, user management, all requests feed                   |
| **Create Request**    | Multi-section form with sidebar tips                               |
| **My Requests**       | Paginated card grid with status filter tabs                        |
| **Donate**            | Stripe payment with preset amounts + impact preview                |

---

## 🚀 Deployment

The client is deployed on **Netlify** with a `_redirects` file for SPA routing:

```
/* /index.html 200
```

The backend is deployed separately on **Render / Railway**.

---

## 👨‍💻 Developer

**Suronjit**

- GitHub: [@suronjit02](https://github.com/suronjit02)
- LinkedIn: [linkedin.com/in/suronjit02](https://www.linkedin.com/in/suronjit02/)
- Email: suronjit02@gmail.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**⭐ If this project helped you or impressed you, please give it a star!**

_Built with ❤️ to save lives — because every second counts._

</div>
