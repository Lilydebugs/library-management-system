# Library Management System (Capstone)

Full-stack Library Management System built with *NestJS, Prisma, PostgreSQL (Neon), and React (Vite)*.

## Live URLs
- *Frontend (Client):* https://library-management-system-9spt.vercel.app
- *Backend (API):* https://://library-management-api-ouvy.onrender.com

## Features
- *Authentication & RBAC:* JWT login/registration with PATRON and ADMIN roles.
- *Catalog Browsing & Search:* Filter books by title, author, or genre; view copy availability.
- *Reading List:* Save and manage personal reading lists.
- *Borrow Request Tracking:* Patrons request books; admins approve/return with automatic overdue fine calculation.
- *Space Booking:* Book study rooms with backend time-slot overlap conflict detection.
- *Advanced Feature — Book Reviews & Star Ratings:* Patrons rate books (1–5 stars) and post reviews with live average ratings.

## Demo Accounts
- *Admin:* admin@library.com / password123- *Patron:* patron@library.com / ## Tech Stack
- **Frontend:** React, Vite, JavaScript/TypeScript, CSS
- **Backend:** NestJS, TypeScript, JWT Authentication, Passport
- **Database & ORM:** PostgreSQL (Neon), Prisma ORM
- **Testing & Deployment:** Jest (Unit & E2E), Vercel (Frontend), Render (Backend)

## Local Setup Instructions

### 1. Clone the Repository
```bash
git clone [https://github.com/Lilydebugs/library-management-system.git](https://github.com/Lilydebugs/library-management-system.git)
cd library-management-systemcd api
npm install
# Create a .env file with DATABASE_URL and JWT_SECRET
npx prisma db push
npx prisma db seed
npm run start:devcd client
npm install
# Create a .env file with VITE_API_URL=http://localhost:3000
npm run dev