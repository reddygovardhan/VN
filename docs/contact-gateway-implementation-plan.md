# Implementation Plan: Contact Form Integration with SwanMail Gateway API

## 1. Goal & Scope
Integrate the existing Contact Us form ([ContactForm.tsx](file:///c:/Users/reddy/Downloads/VN/components/sections/ContactForm.tsx)) with the **SwanMail Contact Gateway API** (`POST /api/v1/gateway/contact`) so that:
1. Visitor submissions are securely forwarded from a Next.js server-side API route to SwanMailServer and delivered to `contact@vijayanainika.com`.
2. SwanMailServer sends an automatic confirmation reply (`autoReply: true`) to the visitor's submitted email address.
3. Existing pages, Contentful CMS integration, theme, navigation, and static routes remain completely unaffected.

---

## 2. Architecture & Security Design

```
[Browser: ContactForm.tsx]
        │  POST /api/contact (JSON: name, email, phone, subject, message)
        ▼
[Next.js Server: app/api/contact/route.ts]
        │  1. Validate & sanitize request payload
        │  2. Attach server-side x-api-key (SWAN_GATEWAY_API_KEY)
        │  3. POST to SWANMAIL_GATEWAY_URL
        ▼
[SwanMailServer: /api/v1/gateway/contact]
        │  1. Send inquiry email to contact@vijayanainika.com (reply_to = visitor email)
        │  2. Send auto-reply email to visitor email
        ▼
[202 Accepted] ──► [200 OK to Browser] ──► Show confirmation banner
```

### Security Rules
- `SWAN_GATEWAY_API_KEY` and `SWANMAIL_GATEWAY_URL` must remain **server-only** environment variables (no `NEXT_PUBLIC_` prefix).
- Never expose `SWAN_GATEWAY_API_KEY` in client components or browser network responses.
- Validate all incoming fields on the server before calling the upstream gateway.

---

## 3. Environment Configuration

### Required Server Variables
| Variable | Purpose | Example |
| :--- | :--- | :--- |
| `SWANMAIL_GATEWAY_URL` | Full SwanMail Gateway contact endpoint | `https://swan-mail-production.up.railway.app/api/v1/gateway/contact` |
| `SWAN_GATEWAY_API_KEY` | Bearer / `x-api-key` secret for SwanMail Gateway | `swan_gw_...` |
| `SWAN_GATEWAY_TO` *(optional)* | Override target inbox (defaults to `contact@vijayanainika.com`) | `contact@vijayanainika.com` |

### Important File Note
- Verify that the project uses `.env.local` (with a leading dot) for local Next.js runs, rather than `env.local` (without a dot), because Next.js only loads `.env.local`, `.env`, etc.
- Update `.env.example` with placeholder keys (`SWANMAIL_GATEWAY_URL=`, `SWAN_GATEWAY_API_KEY=`) for developer onboarding.

---

## 4. Field Mapping (ContactForm → SwanMail Gateway)

| ContactForm Field | Gateway Payload Field | Notes |
| :--- | :--- | :--- |
| `name` | `name` | Required, trimmed, 1–120 chars |
| `email` | `email` | Required, valid email format (used as `reply_to` & auto-reply target) |
| `subject` | `subject` | Optional, defaults to `"General Inquiry"` (prefixed `[Contact]` by gateway) |
| `message` | `message` | Required, trimmed, 1–10,000 chars |
| `phone` | `metadata.phone` | Optional, passed in flat `metadata` object alongside `metadata.page: "/contact"` |
| *(server constant)* | `to` | `process.env.SWAN_GATEWAY_TO \|\| "contact@vijayanainika.com"` |
| *(server constant)* | `sourceApp` | `"vijayanainika-website"` |
| *(server constant)* | `autoReply` | `true` |
| *(server constant)* | `autoReplySubject` | `"Thank you for contacting Vijayanainika Consulting Pvt Ltd."` |
| *(server constant)* | `autoReplyMessage` | Confirmation message stating the team will respond within one business day |

---

## 5. Step-by-Step Implementation Plan

### Step 1: Environment Template
- Update `.env.example` to document `SWANMAIL_GATEWAY_URL` and `SWAN_GATEWAY_API_KEY` (and optional `SWAN_GATEWAY_TO`).
- Confirm `.env.local` contains valid values for local testing (never commit `.env.local`).

### Step 2: Create Server Route Handler (`app/api/contact/route.ts`)
- Export `POST(request: Request)`:
  1. Check `SWANMAIL_GATEWAY_URL` and `SWAN_GATEWAY_API_KEY` exist; if missing, log server error and return `503` with a safe JSON error.
  2. Parse JSON body safely (`try/catch` for malformed JSON → `400`).
  3. Validate `name`, `email`, `message` (non-empty, length bounds matching gateway limits) and optional `phone` / `subject`.
  4. Forward `POST` request to `process.env.SWANMAIL_GATEWAY_URL` with headers:
     - `Content-Type: application/json`
     - `x-api-key: process.env.SWAN_GATEWAY_API_KEY`
  5. Handle upstream responses:
     - `200`/`202` → return `200` `{ success: true, autoReplySent: Boolean(data?.data?.autoReply?.sent) }`.
     - `400` → return `400` with validation error message.
     - `401` / `403` / `502` / `503` or network timeout → log details server-side and return a clean `502` user-friendly error message without leaking secrets.

### Step 3: Update Client Form (`components/sections/ContactForm.tsx`)
- Add `isSubmitting` and `error` states while keeping the existing UI, styling, and theme intact:
  - Disable the submit button and show `"Sending..."` during submission.
  - Send `POST /api/contact` with `{ name, email, phone, subject, message }`.
  - On success: show the confirmation banner (mentioning that a confirmation email has been sent to their inbox) and reset the form.
  - On failure: show a clear error alert and **preserve** the user's entered form values so they can retry without retyping.

### Step 4: Verification & Testing
1. Run `npm run build` to verify TypeScript types, ESLint, and Next.js build (confirming `/api/contact` is registered as a dynamic route while all existing pages remain static).
2. Test `GET /api/v1/gateway/health` (optional check) or submit a test form from `/contact` against the running app to verify:
   - Email arrives at `contact@vijayanainika.com` with `reply_to` set to the visitor's email and `phone` shown in metadata.
   - Visitor receives the auto-reply email.
   - Error state displays properly when fields are invalid or the gateway is unreachable.

### Step 5: Developer Documentation
- After implementation and verification pass, create a developer reference document (e.g., `docs/contact-gateway-developer-guide.md`) covering:
  - Architecture & request/response flow
  - Environment variables & deployment checklist (Vercel / Railway / Node)
  - Payload schema & error codes
  - Troubleshooting guide (e.g., `.env.local` naming, `401`/`403`/`502` responses, Resend domain verification)
