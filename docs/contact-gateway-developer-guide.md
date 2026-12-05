# Developer Guide: Contact Form & SwanMail Gateway Integration

This document describes the implemented contact form submission pipeline in the Vijayanainika Consulting Pvt Ltd. (`vnc-corporate-site`) Next.js application.

---

## 1. Overview

The Contact Us form submits visitor inquiries through a **server-side Next.js Route Handler** (`POST /api/contact`) to the **SwanMail Contact Gateway API** (`POST /api/v1/gateway/contact`).

Key design properties:
- **Zero client secret exposure:** `SWAN_GATEWAY_API_KEY` is read strictly on the server inside `app/api/contact/route.ts`.
- **Automatic visitor confirmation:** Every valid submission enables `autoReply: true`, instructing SwanMailServer to send a confirmation email to the visitor's email address and set `reply_to` on the team's inbox email.
- **Non-disruptive:** All existing static pages and Contentful CMS routes remain static (`○`) and unchanged.

---

## 2. Files Involved

| File | Role |
| :--- | :--- |
| [app/api/contact/route.ts](file:///c:/Users/reddy/Downloads/VN/app/api/contact/route.ts) | Validates form payload, attaches `x-api-key`, calls SwanMail Gateway with a 15s timeout, and returns normalized JSON to the browser. |
| [components/sections/ContactForm.tsx](file:///c:/Users/reddy/Downloads/VN/components/sections/ContactForm.tsx) | Client form component managing `isSubmitting`, `submitted`, and `error` states. Preserves user input if submission fails. |
| [.env.example](file:///c:/Users/reddy/Downloads/VN/.env.example) | Documents required server-side environment variables. |
| `.env.local` | Local environment values (ignored by `.gitignore`, never committed). |

---

## 3. Environment Variables

Configure these variables in `.env.local` (for local development) and in your hosting platform's environment settings (e.g., Vercel / Railway / Docker):

```env
SWANMAIL_GATEWAY_URL=https://swan-mail-production.up.railway.app/api/v1/gateway/contact
SWAN_GATEWAY_API_KEY=swan_gw_your_api_key_here
SWAN_GATEWAY_TO=contact@vijayanainika.com
```

### Notes
- **URL Normalization:** `normalizeGatewayUrl()` in `app/api/contact/route.ts` accepts either the full endpoint (`https://.../api/v1/gateway/contact`) or just the base origin (`https://swan-mail-production.up.railway.app`) and appends `/api/v1/gateway/contact` automatically.
- **Default Recipient:** If `SWAN_GATEWAY_TO` is omitted, `app/api/contact/route.ts` defaults `to` to `contact@vijayanainika.com`.
- **Never use `NEXT_PUBLIC_`:** Do **not** prefix `SWAN_GATEWAY_API_KEY` with `NEXT_PUBLIC_`, as that would bundle the secret into browser JavaScript.

---

## 4. API Contract (`POST /api/contact`)

### Request Body (from `ContactForm.tsx`)
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+91 98765 43210",
  "subject": "IT & Software",
  "message": "We would like to discuss a portal modernization project."
}
```

### Server Validation Rules
- `name`: required, trimmed string, 1–120 characters
- `email`: required, trimmed string matching `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- `message`: required, trimmed string, 1–10,000 characters
- `subject`: optional string, defaults to `"General Inquiry"`
- `phone`: optional string, forwarded inside `metadata.phone`

### Upstream Payload Sent to SwanMail Gateway
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "IT & Software",
  "message": "We would like to discuss a portal modernization project.",
  "to": "contact@vijayanainika.com",
  "sourceApp": "vijayanainika-website",
  "metadata": {
    "page": "/contact",
    "phone": "+91 98765 43210"
  },
  "autoReply": true,
  "autoReplySubject": "Thank you for contacting Vijayanainika Consulting Pvt Ltd.",
  "autoReplyMessage": "Dear Jane Doe,\n\nThank you for reaching out to Vijayanainika Consulting Pvt Ltd. ..."
}
```

### Responses Returned to Client
- **`200 OK`**
  ```json
  {
    "success": true,
    "autoReplySent": true
  }
  ```
- **`400 Bad Request`** — Validation error (`{ "success": false, "error": "..." }`)
- **`502 Bad Gateway`** — Upstream gateway error or network timeout
- **`503 Service Unavailable`** — `SWAN_GATEWAY_API_KEY` not configured on server

---

## 5. Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| `503` error in local dev | `.env.local` missing or named `env.local` without leading dot | Ensure the file is named `.env.local` and restart `npm run dev`. |
| `502` with `401 UNAUTHORIZED` in server logs | `SWAN_GATEWAY_API_KEY` mismatch | Verify `SWAN_GATEWAY_API_KEY` matches the key configured on SwanMailServer. |
| `502` with `403 FORBIDDEN` in server logs | Target domain not allowed | Ensure `vijayanainika.com` is in `SWAN_GATEWAY_ALLOWED_DOMAINS` on SwanMailServer. |
| Auto-reply not received | Visitor email in spam or Resend domain unverified | Check Resend dashboard logs and verify `SWAN_GATEWAY_FROM` domain DNS records. |
