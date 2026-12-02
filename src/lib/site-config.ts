export const siteConfig = {
  appName: "LBRDC Timekeeping",
  organization: "LBP Resources and Development Corporation",
  organizationShort: "LBRDC",
  tagline: "Enterprise Biometric Timekeeping, Workforce Attendance & Kiosk Fleet Platform",
  description:
    "Official enterprise timekeeping, biometric attendance, employee self-service, and Google Calendar workforce scheduling platform of LBP Resources and Development Corporation (LBRDC).",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://lbrdc-software.com",
  portalUrl: process.env.NEXT_PUBLIC_PORTAL_URL || "https://timekeep.lbrdc-software.com",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@lbrdc-software.com",
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  lastUpdated: "December 2, 2026",
  googleScopes: [
    {
      scope: "https://www.googleapis.com/auth/calendar",
      title: "Google Calendar API (Calendar Read & Event Sync)",
      purpose:
        "Used exclusively by authorized LBRDC HR and IT administrators to synchronize official Philippine holidays, work suspensions, shift announcements, Work-From-Home (WFH) schedules, and organizational attendance events in Asia/Manila (UTC+8) timezone.",
    },
  ],
} as const;
