import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy and Google API User Data Disclosure for ${siteConfig.appName} by ${siteConfig.organization}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00593B] hover:text-emerald-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {siteConfig.appName} Home
      </Link>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#00593B]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Privacy &amp; Google User Data Compliance
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective / Last Updated: {siteConfig.lastUpdated} &bull; Application:{" "}
          <strong>{siteConfig.appName}</strong> &bull; Operator:{" "}
          <strong>
            {siteConfig.organization} ({siteConfig.organizationShort})
          </strong>
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
            <p className="mt-2">
              {siteConfig.organization} (&ldquo;{siteConfig.organizationShort}
              &rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;)
              operates the <strong>{siteConfig.appName}</strong> platform—
              including the Web Administration &amp; Employee Portal (
              <span className="font-mono text-xs">{siteConfig.portalUrl}</span>
              ), S-Timekeeping Standalone Biometric Kiosk applications,
              I-Timekeeping Mobile app, and Zhentinel companion utilities. This
              Privacy Policy explains what information we collect, how we use
              and protect it, and specifically how we handle data received from
              Google APIs.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. Information We Collect
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Employee &amp; Account Information:</strong> Employee
                ID, full name, department, position, assigned satellite
                location, work schedule, payroll group, email address, and
                role-based access credentials.
              </li>
              <li>
                <strong>Attendance &amp; Verification Records:</strong> Clock-in
                and clock-out timestamps, Daily Time Record (DTR) logs, Work-From-Home
                (WFH) filings and approvals, uploaded HR document requests, and
                biometric verification templates/capture records used strictly
                for employee attendance authentication.
              </li>
              <li>
                <strong>Location &amp; Device Telemetry:</strong> GPS
                coordinates and reverse-geocoded addresses captured during
                authorized mobile/field or WFH check-ins, plus kiosk device
                health metrics (online status, app version, storage, battery
                charge protection telemetry) for fleet maintenance.
              </li>
              <li>
                <strong>Google Calendar API Data (Authorized Admins):</strong>{" "}
                When an authorized LBRDC administrator connects a Google account
                via Google OAuth 2.0, {siteConfig.appName} accesses Google
                Calendar events solely to synchronize company holidays, work
                suspensions, shift announcements, WFH schedules, and attendance
                calendar entries.
              </li>
            </ul>
          </section>

          <section className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
            <h2 className="text-lg font-bold text-[#00593B]">
              3. Google API User Data &amp; Limited Use Disclosure
            </h2>
            <p className="mt-2 text-slate-800">
              <strong>{siteConfig.appName}</strong> requests the{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#00593B]">
                https://www.googleapis.com/auth/calendar
              </code>{" "}
              scope exclusively for organizational calendar synchronization
              within the LBRDC Timekeeping dashboard (e.g., creating, updating,
              listing, and removing company schedule/holiday events in{" "}
              <span className="font-mono text-xs">Asia/Manila</span> timezone).
            </p>
            <p className="mt-3 font-medium text-slate-900">
              {siteConfig.appName}&apos;s use and transfer to any other app of
              information received from Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00593B] underline underline-offset-2"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
              <li>
                We do <strong>not</strong> sell Google user data to third
                parties.
              </li>
              <li>
                We do <strong>not</strong> use Google user data for targeted
                advertising, marketing, or profiling.
              </li>
              <li>
                We do <strong>not</strong> use Google Workspace API data to
                develop, improve, or train generalized artificial intelligence
                (AI) or machine learning (ML) models.
              </li>
              <li>
                We do <strong>not</strong> allow humans to read Google Calendar
                data except with explicit administrator authorization, as
                necessary for security/troubleshooting, or to comply with
                applicable Philippine law.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              4. How We Use Collected Data
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                Authenticate authorized employees and prevent proxy attendance
                at branch kiosks and mobile check-ins.
              </li>
              <li>
                Generate accurate Individual Attendance Records (IAR), Daily Time
                Records (DTR), payroll groupings, and audit trails.
              </li>
              <li>
                Manage employee Work-From-Home requests, document submissions,
                Smart ID card generation, and organizational calendar events.
              </li>
              <li>
                Maintain kiosk hardware health, software updates, and system
                security logs.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              5. Data Storage, Security &amp; Retention
            </h2>
            <p className="mt-2">
              All communications between web clients, Android kiosks, mobile
              applications, and LBRDC servers are protected using HTTPS/TLS
              encryption. Access to attendance records, biometric templates, and
              administrative tools is restricted by Role-Based Access Control
              (RBAC), JWT authentication, and audit logging. Google OAuth
              credentials and refresh tokens are stored exclusively on secured
              backend servers.
            </p>
            <p className="mt-2">
              Attendance and HR records are retained in accordance with{" "}
              {siteConfig.organizationShort} corporate retention schedules and
              applicable Philippine labor and data privacy regulations (Data
              Privacy Act of 2012, Republic Act No. 10173). Cached Google
              Calendar event data is retained only as needed to display and
              synchronize active schedules and is deleted upon disconnection or
              administrator request.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              6. Your Rights, Data Deletion &amp; Revoking Google Access
            </h2>
            <p className="mt-2">
              Authorized users and administrators may request access,
              correction, or deletion of their stored records by contacting
              LBRDC IT / HR Administration. Any administrator who authorized
              Google Calendar integration may revoke{" "}
              <strong>{siteConfig.appName}</strong>&apos;s access at any time by
              visiting{" "}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#00593B] underline underline-offset-2"
              >
                https://myaccount.google.com/permissions
              </a>{" "}
              and removing {siteConfig.appName}. Upon revocation, stored OAuth
              tokens become invalid and calendar synchronization stops
              immediately.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">7. Contact Us</h2>
            <p className="mt-2">
              For privacy inquiries, Google OAuth verification questions, or
              data deletion requests regarding{" "}
              <strong>{siteConfig.appName}</strong>, please contact:
            </p>
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-800">
              <p className="font-bold">
                {siteConfig.organization} ({siteConfig.organizationShort})
              </p>
              <p className="mt-1">IT &amp; Software Administration</p>
              <p className="mt-1">
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="font-semibold text-[#00593B] underline underline-offset-2"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p className="mt-1">
                Web Portal:{" "}
                <a
                  href={siteConfig.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#00593B] underline underline-offset-2"
                >
                  {siteConfig.portalUrl}
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
