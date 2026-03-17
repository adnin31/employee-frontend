# Employee Frontend

React + TypeScript frontend for the Employee Management system, built with Vite and TailwindCSS.

---

## ✅ Prerequisites

| App | Version | Download |
|-----|---------|----------|
| [Node.js](https://nodejs.org/) | v18+ | Required |
| [npm](https://www.npmjs.com/) | v9+ | Comes with Node.js |

> The backend must be running before the frontend can fetch any data. See [employee-backend](https://github.com/adnin31/employee-backend).

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone git@adnin-personal:adnin31/employee-frontend.git
cd employee-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the API base URL

Open `src/api/client.ts` and set the `baseURL` to point to your running backend:

```typescript
// Using localhost
baseURL: 'http://localhost:7000/api/v1',

// Or using OrbStack magic domain (macOS with OrbStack)
baseURL: 'https://api.employee-backend.orb.local/api/v1',
```

### 4. Start the development server

```bash
npm run dev
```

The app will be available at: **[http://localhost:5173](http://localhost:5173)**

---

## 🔐 Default Login

| Field | Value |
|-------|-------|
| Email | `admin@company.com` |
| Password | `admin123` |
| Role | HRD (Admin) |

---

## 🗺️ Available Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/login` | Public | Login page (redirects if already logged in) |
| `/` | All users | Attendance check-in / check-out |
| `/summary` | All users | Attendance history with date filters |
| `/profile` | All users | View and edit your profile |
| `/admin/employees` | HRD only | Employee Management (Add, Edit, Delete) |

---

## 🛠️ Tech Stack

| Library | Purpose |
|---------|---------|
| [React 18](https://react.dev/) | UI framework |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [TailwindCSS](https://tailwindcss.com/) | Styling |
| [TanStack Query](https://tanstack.com/query) | Data fetching & caching |
| [React Router v6](https://reactrouter.com/) | Client-side routing |
| [React Hook Form](https://react-hook-form.com/) | Form handling |
| [Zod](https://zod.dev/) | Schema validation |
| [Axios](https://axios-http.com/) | HTTP client |
| [Lucide React](https://lucide.dev/) | Icons |

---

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.
