# 🐉 Silver-Dragon Café & Restaurant

A production-ready, full-stack café restaurant web application with dine-in reservations, third-party order redirects, and an admin dashboard.

---

## 🧱 Tech Stack

| Layer      | Technology                            |
|------------|---------------------------------------|
| Frontend   | React (Vite) · Tailwind CSS · Axios  |
| Backend    | Node.js · Express · MVC Architecture |
| Database   | PostgreSQL via **Neon** (serverless)  |
| ORM        | Prisma                                |
| Auth       | JWT (jsonwebtoken + bcryptjs)         |
| Deployment | Vercel (FE) · Railway/Render (BE)     |

---

## 📁 Project Structure

```
cafe/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma       # DB schema (Reservation, Table, MenuItem, Admin)
│   │   └── seed.js             # Seeds admin, tables, and menu items
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── reservationController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   ├── models/
│   │   │   └── prismaClient.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── reservationRoutes.js
│   │   └── app.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── api/axios.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── FloatingCTA.jsx
│   │   │   ├── OrderModal.jsx
│   │   │   ├── ReservationForm.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Reservation.jsx
│   │   │   └── admin/
│   │   │       ├── Login.jsx
│   │   │       └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

**Backend** — copy `.env.example` to `.env` and fill in:

```bash
cd backend
copy .env.example .env
```

Edit `backend/.env`:
```env
DATABASE_URL="your_neon_pooled_connection_string"
DIRECT_URL="your_neon_direct_connection_string"
JWT_SECRET="your_very_long_random_secret"
JWT_EXPIRES_IN="7d"
PORT=5000
FRONTEND_URL="http://localhost:5173"
```

**Frontend** — copy `.env.example` to `.env`:

```bash
cd frontend
copy .env.example .env
```

### 3. Set Up Neon Database

1. Go to [console.neon.tech](https://console.neon.tech)
2. Open your project → **Connection Details**
3. Copy the **Pooled** connection string → paste as `DATABASE_URL`
4. Copy the **Direct** connection string → paste as `DIRECT_URL`

### 4. Generate Prisma Client & Push Schema

```bash
cd backend
npx prisma generate
npx prisma db push
```

### 5. Seed the Database

```bash
cd backend
npm run db:seed
```

This creates:
- **Admin**: `admin@silverdragon.com` / `admin123`
- **10 restaurant tables** (capacities 2–10)
- **20 sample menu items**

> ⚠️ Change the default admin password after first login in production.

### 6. Run Development Servers

**Backend** (terminal 1):
```bash
cd backend
npm run dev
# API running at http://localhost:5000
```

**Frontend** (terminal 2):
```bash
cd frontend
npm run dev
# App running at http://localhost:5173
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint           | Auth     | Description         |
|--------|--------------------|----------|---------------------|
| POST   | `/api/auth/login`  | Public   | Admin login → JWT   |

### Reservations
| Method | Endpoint                  | Auth     | Description                    |
|--------|---------------------------|----------|--------------------------------|
| POST   | `/api/reservations`       | Public   | Create new reservation         |
| GET    | `/api/reservations`       | 🔒 Admin | List all (filterable by status)|
| PUT    | `/api/reservations/:id`   | 🔒 Admin | Update status                  |
| DELETE | `/api/reservations/:id`   | 🔒 Admin | Delete reservation             |

### Health
| Method | Endpoint    | Description      |
|--------|-------------|------------------|
| GET    | `/health`   | Server health    |

---

## 📱 Pages & Features

| Page              | URL                   | Description                            |
|-------------------|-----------------------|----------------------------------------|
| Home              | `/`                   | Hero, features, CTA trio, testimonials |
| Menu              | `/menu`               | 20 items, category filters             |
| About             | `/about`              | Story, values, hours                   |
| Contact           | `/contact`            | Info cards, Google Maps embed          |
| Reservation       | `/reservation`        | Booking form with real-time validation |
| Admin Login       | `/admin/login`        | JWT auth for admin access             |
| Admin Dashboard   | `/admin/dashboard`    | Manage all reservations                |

---

## 🚀 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy dist/ to Vercel
```
Set `VITE_API_URL` in Vercel environment variables to your Railway/Render backend URL.

### Backend → Railway or Render
- Set all `.env` variables in the platform dashboard
- Start command: `npm start`
- Run `npx prisma migrate deploy` as a build command

---

## 🔐 Admin Credentials (Default)

| Field    | Value                        |
|----------|------------------------------|
| Email    | `admin@silverdragon.com`     |
| Password | `admin123`                   |

> **Change these in production!** Run `npm run db:seed` to re-seed or update directly in Prisma Studio (`npm run db:studio`).

---

## 📦 Key Scripts

### Backend
| Script          | Command                      |
|-----------------|------------------------------|
| Start (prod)    | `npm start`                  |
| Start (dev)     | `npm run dev`                |
| Prisma generate | `npm run db:generate`        |
| Push schema     | `npm run db:push`            |
| Run migrations  | `npm run db:migrate`         |
| Seed DB         | `npm run db:seed`            |
| Prisma Studio   | `npm run db:studio`          |

### Frontend
| Script      | Command          |
|-------------|------------------|
| Dev server  | `npm run dev`    |
| Build       | `npm run build`  |
| Preview     | `npm run preview`|
