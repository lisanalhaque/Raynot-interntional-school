# Raynott International School — Web Platform (MERN)

Full-stack web application for **Raynott International School**, Kochi (`Nursery` to `Grade 12`, CBSE). Built as a monorepo with a React + Vite frontend (`client/`) and an Express + MongoDB REST API (`server/`).

## Key Features

- **Public School Website**: Home, About Us (with History timeline, Vision, Mission, Leadership Messages, Team), Academics (5 wings with tabs, accordions, academic calendar, daily timetable), Infrastructure, Facilities, Student Life, Activities & Events, Filterable Gallery with accessible lightbox, News & Updates, Parent Corner, Student Corner, Careers, Contact Us, Pay Fees, and ERP Portal Login interfaces.
- **Online Admissions Workflow**: Multi-step admission wizard with per-step validation, age-for-class checks, document upload (`PDF`/`JPG`/`PNG`/`WebP`, max 2 MB), review summary, and collision-safe application number generation (`RIS-YYYY-NNNNNN`).
- **Privacy-Safe Status Lookup**: Public tracking endpoint returns only application number, current review stage, and last updated timestamp—never exposing student or parent personal data.
- **Standalone Frontend Mode**: When `VITE_API_BASE_URL` is omitted, the client automatically falls back to a simulated service with `localStorage` persistence for demo submissions.
- **Accessibility & Performance**: Semantic landmarks, keyboard-navigable dropdowns/tabs/accordions/modals with focus trap, `IntersectionObserver` scroll reveal & counters respecting `prefers-reduced-motion`, lazy-loaded routes, and WebP imagery.

## Tech Stack

- **Client**: React 19, Vite, React Router DOM, Lucide React, plain CSS with BEM conventions and CSS custom properties
- **Server**: Node.js, Express 4, Mongoose 8, Zod, Multer, Helmet, CORS, Express Rate Limit, Express Mongo Sanitize, HPP, Morgan (development only)
- **Database**: MongoDB

## Folder Structure

```text
raynott-international-school/
├── client/
│   ├── public/          # _headers, robots.txt, sitemap.xml, favicon.svg
│   ├── src/
│   │   ├── components/  # common, layout, sections, forms (each with BEM CSS)
│   │   ├── data/        # school info, navigation, programmes, fees, FAQs, news
│   │   ├── hooks/       # useForm, useDebounce, useScrollReveal, useDocumentMeta, useAnimatedCounter
│   │   ├── pages/       # Route pages + 404
│   │   ├── routes/      # Lazy-loaded AppRoutes
│   │   ├── services/    # apiClient, mockApi, schoolApi
│   │   ├── styles/      # tokens.css, reset.css, global.css, utilities.css
│   │   └── utils/       # validation, formatters, cache
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/      # env.js, db.js
│   │   ├── controllers/ # thin request handlers
│   │   ├── middleware/  # rateLimiters, upload, validateRequest, errorHandler, notFound
│   │   ├── models/      # Admission, Enquiry, CampusVisit, ContactMessage, CareerApplication, NewsItem, Counter
│   │   ├── routes/      # /api/v1 routers
│   │   ├── seed/        # seed.js
│   │   ├── utils/       # asyncHandler, logger, appError, apiResponse, generateApplicationNumber, constants
│   │   ├── validators/  # Zod strict schemas
│   │   ├── app.js
│   │   └── server.js
│   ├── uploads/         # Private upload storage (gitignored, never served publicly)
│   ├── .env.example
│   ├── eslint.config.js
│   └── package.json
├── .gitignore
├── .prettierignore
├── .prettierrc
└── README.md
```

## Local Setup

### Prerequisites

- Node.js 20+
- MongoDB 7+ (local instance or MongoDB Atlas URI)

### 1. Server Setup

```bash
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```

### 2. Client Setup

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

### `server/.env`

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | HTTP port for Express API | `5000` |
| `NODE_ENV` | `development` or `production` | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/raynott_school` |
| `CLIENT_ORIGIN` | Allowed CORS origin(s), comma-separated | `http://localhost:5173` |

### `client/.env`

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend base URL (omit for standalone demo mode) | `http://localhost:5000/api/v1` |
| `VITE_WHATSAPP_NUMBER` | WhatsApp enquiry number (country code + digits) | `919847012345` |
| `VITE_MAP_EMBED_URL` | Google Maps embed URL for Contact page | `https://www.google.com/maps/embed?...` |

## API Documentation (`/api/v1`)

All responses use `{ "success": boolean, "message": string, "data": object | array | null }`.

### `GET /api/v1/health`

Returns server and database readiness.

```json
{
  "success": true,
  "message": "Server is healthy",
  "data": { "status": "ok", "database": "connected" }
}
```

### `GET /api/v1/news?category=Academics`

Returns up to 30 published news items sorted newest first. Optional `category` filter (`Academics`, `Events`, `Sports`, `Achievements`, `Circulars`).

### `POST /api/v1/admissions`

Accepts `multipart/form-data` with student, parent, and address fields plus optional/required document uploads (`birthCertificate`, `marksCard`, `studentPhoto`).

Response (`201 Created`):

```json
{
  "success": true,
  "message": "Admission application submitted successfully",
  "data": {
    "applicationNumber": "RIS-2027-000001",
    "status": "Received"
  }
}
```

### `GET /api/v1/admissions/status/:applicationNumber`

Returns only the application status without personal information:

```json
{
  "success": true,
  "message": "Application status retrieved",
  "data": {
    "applicationNumber": "RIS-2027-000001",
    "status": "Received",
    "updatedAt": "2026-12-20T06:00:00.000Z"
  }
}
```

### `POST /api/v1/enquiries`

Body: `{ "parentName", "studentName", "classApplyingFor", "phone", "email", "message" }`.

### `POST /api/v1/campus-visits`

Body: `{ "visitorName", "phone", "email", "preferredDate", "timeSlot", "purpose", "notes" }`.

### `POST /api/v1/contact`

Body: `{ "name", "email", "phone", "subject", "message" }`.

### `POST /api/v1/careers`

Accepts `multipart/form-data` with `fullName`, `email`, `phone`, `position`, `qualification`, `experienceYears`, `coverNote`, and optional `resume` file.

## Scripts

- **Client**: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`
- **Server**: `npm run dev`, `npm start`, `npm run seed`, `npm run lint`

## Deployment

- **Database**: Provision a cluster in MongoDB Atlas, create a least-privilege database user, configure network IP rules, and copy the SRV connection string to `MONGODB_URI`.
- **Server (Render)**: Backend service: `https://raynot-interntional-school.onrender.com`. Deploy `server/`, set `NODE_ENV=production`, `MONGODB_URI`, and `CLIENT_ORIGIN=https://raynot-interntional-school.vercel.app`, then run `npm run seed`.
- **Client (Vercel)**: Frontend: `https://raynot-interntional-school.vercel.app`. Set root directory to `client/`, build command `npm run build`, output directory `dist`, and configure `VITE_API_BASE_URL=https://raynot-interntional-school.onrender.com/api/v1`. `client/vercel.json` includes SPA routing and security headers.

## Security

### Protections Implemented

- **Input Validation & Schema Strictness**: Every POST and param endpoint is validated with Zod `.strict()` schemas to reject unknown fields, trim whitespace, and enforce length and regex constraints (`10`-digit phone, `6`-digit PIN, email, class allowlist, age bounds). Mongoose schemas enforce `strict: true` and field limits.
- **API Hardening**: `helmet` security headers, strict `cors` allowlist from `CLIENT_ORIGIN`, `express-rate-limit` globally (`200` req / 15 min) and strictly on form endpoints (`15` req / 15 min), `express-mongo-sanitize` against operator injection, `hpp` against HTTP parameter pollution, and `100kb` request body limits.
- **File Upload Safety**: `multer` enforces a `2 MB` ceiling, allowlists MIME types and extensions (`JPG`, `PNG`, `WebP`, `PDF`), renames files with `crypto.randomUUID()`, stores them in `server/uploads/` outside any static directory, and cleans up orphaned files on validation failure.
- **Frontend Safety**: No `dangerouslySetInnerHTML`, `eval`, or `innerHTML`; external links include `rel="noopener noreferrer"`; map iframe uses `sandbox` and `referrerPolicy`; login and fee-payment UIs never store passwords or payment details; forms include hidden honeypot fields and submit cooldowns; static host CSP and security headers are configured in `_headers` and `vercel.json`.
- **Privacy & Error Handling**: Production responses omit stack traces and internal DB errors. Admission status lookup projects only `applicationNumber`, `status`, and `updatedAt`.

### Additional Controls Needed Before a Real Production Launch

No web application should be described as completely immune to threats. Before handling live student records or payments in production, add:

1. **Staff & Admin Authentication/Authorization**: Implement OAuth2 / OIDC or short-lived JWTs with MFA and RBAC for any future staff dashboard reading submitted admissions or resumes.
2. **CSRF Protection**: Add CSRF tokens (`SameSite=Lax`/`Strict` cookies + token validation) if cookie-based sessions are introduced.
3. **Malware Scanning & Object Storage**: Stream uploaded PDFs/images to private encrypted object storage (such as S3/GCS with ClamAV or cloud malware scanning) rather than ephemeral container disks.
4. **HTTPS & Secrets Management**: Terminate TLS everywhere and store credentials in the host platform's secret manager with key rotation.
5. **Centralised Monitoring, Backups & Dependency Hygiene**: Enable structured log aggregation, alerting on 4xx/5xx spikes, automated encrypted MongoDB Atlas backups, and scheduled `npm audit` / dependency updates.
