# CaterPro (client)

CaterPro is a catering service management platform. Customers request fixed-price catering packages, managers accept and run the events, and customers pay online after the event. This repository holds the website. The API is in [caterpro-server](https://github.com/Afrid25/caterpro-server).

- **Live site:** https://caterpro-client-theta.vercel.app
- **Live API:** https://caterpro-server-olive.vercel.app

![Home page](screenshots/home.webp)
![Package list with filters](screenshots/packages.webp)
![Package details with the estimated total](screenshots/package-details.webp)

## Key features

**Visitors**
- Search packages by name, filter by category and price, sort by price, and move through pages.
- See the full menu, the caterer, the reviews and an estimated total for a number of guests.
- Register with email or Google.

**Customers**
- Send a booking request and see the total before sending it.
- Follow each step, cancel while the request is pending, and report an issue.
- Pay the full amount by card after the event is completed, and see the payment history.
- Download a booking confirmation as PDF, save packages in a wishlist, and review a paid event.
- Apply to become a catering partner.

**Managers**
- Create, edit and delete their own packages, with menu items and photos.
- Accept or reject requests, and move events from Confirmed to Completed.
- See events as a list or a monthly calendar.
- See revenue, payments, and completed bookings that are not paid yet.

**Admins**
- Approve or reject partners, and activate or deactivate managers.
- Search customers and change a customer into a manager or an admin.
- Manage packages, categories, bookings, reported issues and transactions.
- See platform numbers and charts.
- Edit the contact details, social links, footer text and About introduction of the site.

**Everyone who is logged in**
- The CaterPro Assistant suggests real packages for an event, a number of guests and a budget. It answers 20 messages per day for each user.
- Notifications in the dashboard.

The site works on phones, tablets and desktops, and can be installed as an app. It needs an internet connection: nothing private is stored for offline use.

## Tech stack

Next.js (App Router), React, JavaScript, Tailwind CSS, shadcn/ui style components on Base UI, BetterAuth, MongoDB.

## npm packages

| Package | Used for |
|---|---|
| `next`, `react`, `react-dom` | The app |
| `better-auth`, `mongodb` | Login, sessions and tokens, stored in MongoDB |
| `@base-ui/react`, `class-variance-authority`, `cn` | Dialogs, menus and button styles |
| `react-hook-form`, `@hookform/resolvers`, `zod` | Forms and validation |
| `recharts` | Revenue chart |
| `motion` | Small entry animations |
| `sonner` | Toast messages |
| `lucide-react` | Icons |
| `tailwindcss`, `@tailwindcss/turbopack` | Styles |
| `eslint`, `eslint-config-next` | Code checks |

## Setup

You need Node.js 22 or newer, a MongoDB database, and the [server](https://github.com/Afrid25/caterpro-server) running.

```bash
git clone https://github.com/Afrid25/caterpro-client.git
cd caterpro-client
npm install
cp .env.example .env
npm run dev
```

Fill in `.env` before the last command. The site opens on http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks the code |
| `npm run build` | Makes the production build |
| `npm start` | Runs the production build |

### Environment variables

Names only. `.env.example` explains each one.

- `NEXT_PUBLIC_API_URL`
- `BETTER_AUTH_URL`
- `BETTER_AUTH_SECRET`
- `MONGODB_URI`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

`BETTER_AUTH_URL` must be the same as `CLIENT_URL` in the server, and both apps must use the same database.

## Main API routes

The browser calls the Express API with a short-lived token. The full list is in the [server README](https://github.com/Afrid25/caterpro-server#main-api-routes).

| Route | Used for |
|---|---|
| `/api/auth/*` (this app) | Register, login, logout, session and token |
| `/api/packages`, `/api/categories`, `/api/reviews`, `/api/settings` | Public pages |
| `/api/bookings`, `/api/payments` | Requests, events and payments |
| `/api/stats`, `/api/notifications`, `/api/wishlist` | Dashboards |
| `/api/assistant` | CaterPro Assistant |

## Test payment

Payments run in Stripe test mode. No real money moves. On the Stripe page use:

- Card number: `4242 4242 4242 4242`
- Expiry: any future date
- CVC: any three digits
