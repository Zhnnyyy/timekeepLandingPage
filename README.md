# LBRDC Timekeeping — Official Landing Page

Public Next.js landing page for the **LBRDC Timekeeping** enterprise ecosystem (`LBP Resources and Development Corporation`), designed to satisfy **Google Cloud OAuth Consent Screen Brand & Scope Verification**.

## Included Pages
- `/` — Public overview of the full LBRDC Timekeeping ecosystem (Web Portal, S-Timekeeping Biometric Kiosks, Zhentinel Suite, I-Timekeeping Mobile) + explicit **Google OAuth & API Data Transparency** section.
- `/privacy-policy` — Full Privacy Policy including verbatim **Google API Services User Data Policy (Limited Use)** disclosure, Google Calendar API (`https://www.googleapis.com/auth/calendar`) purpose, data retention, security, and revocation instructions.
- `/terms-of-service` — Enterprise Terms of Service.
- `/robots.txt` & `/sitemap.xml` — Search engine & verification crawler metadata.

## Running with Docker Compose
```bash
cp .env.example .env
# Edit .env with your domain, support email, and optional HOST_PORT (default 3000)
docker compose up -d --build
```

## Running Locally
```bash
npm install
npm run dev
```

## Google Cloud OAuth Consent Screen Verification Setup
1. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SITE_URL` — your verified public domain (e.g., `https://lbrdc-software.com`)
   - `NEXT_PUBLIC_PORTAL_URL` — `https://timekeep.lbrdc-software.com`
   - `NEXT_PUBLIC_SUPPORT_EMAIL` — your official domain support email (must match Google Cloud Console Developer Contact / Support Email)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — optional Google Search Console HTML meta verification token
2. In **Google Cloud Console → Google Auth Platform → Branding**:
   - **App name:** `LBRDC Timekeeping`
   - **App logo:** Upload `public/images/lbrdc.png`
   - **Application home page:** `https://<your-domain>/`
   - **Application privacy policy link:** `https://<your-domain>/privacy-policy`
   - **Application terms of service link:** `https://<your-domain>/terms-of-service`
   - **Authorized domain:** `<your-domain>` (e.g., `lbrdc-software.com`)
