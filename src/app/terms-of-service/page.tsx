import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.appName} operated by ${siteConfig.organization}.`,
};

export default function TermsOfServicePage() {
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
          <FileText className="h-3.5 w-3.5" />
          Terms &amp; Authorized Usage
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
          Terms of Service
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
            <h2 className="text-lg font-bold text-slate-900">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing or using <strong>{siteConfig.appName}</strong>{" "}
              (including the Web Portal, S-Timekeeping Biometric Kiosks,
              I-Timekeeping Mobile app, and Zhentinel companion tools), you
              agree to comply with these Terms of Service and all applicable
              policies of {siteConfig.organization} (
              {siteConfig.organizationShort}).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. Authorized Use
            </h2>
            <p className="mt-2">
              {siteConfig.appName} is a private enterprise workforce management
              system intended solely for authorized employees, supervisors, HR
              officers, and IT administrators of {siteConfig.organizationShort}.
              Unauthorized access, credential sharing, tampering with biometric
              kiosk hardware, spoofing GPS locations, or falsifying attendance
              logs is strictly prohibited and may result in administrative or
              legal action.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              3. Account Security &amp; Responsibilities
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                Users must safeguard their login credentials and report
                suspected unauthorized access to IT Administration immediately.
              </li>
              <li>
                Administrators are responsible for ensuring role permissions,
                shift assignments, and approval workflows follow internal HR
                governance.
              </li>
              <li>
                All administrative actions, manual attendance uploads, and
                device commands are logged for audit integrity.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              4. Third-Party Services &amp; Google API Integration
            </h2>
            <p className="mt-2">
              Certain scheduling and geolocation features integrate with Google
              Calendar API and Google Maps Platform. Use of Google integrations
              is governed by our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#00593B] underline underline-offset-2"
              >
                Privacy Policy
              </Link>{" "}
              and adheres to the Google API Services User Data Policy (including
              Limited Use requirements). Administrators connecting an
              organizational Google account warrant that they are authorized to
              grant calendar synchronization access on behalf of{" "}
              {siteConfig.organizationShort}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              5. Intellectual Property
            </h2>
            <p className="mt-2">
              All software components, branding, layouts, designs, and
              documentation associated with {siteConfig.appName} are the
              property of {siteConfig.organization} ({siteConfig.organizationShort})
              or its respective licensors and may not be copied, redistributed,
              or reverse-engineered without prior written authorization.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              6. Availability &amp; Modifications
            </h2>
            <p className="mt-2">
              {siteConfig.organizationShort} strives to keep{" "}
              {siteConfig.appName} available continuously but may perform
              scheduled maintenance, security updates, or feature improvements.
              We may update these Terms of Service from time to time; the
              effective date at the top of this page reflects the latest
              revision.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">7. Contact</h2>
            <p className="mt-2">
              Questions regarding these Terms of Service may be directed to{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="font-semibold text-[#00593B] underline underline-offset-2"
              >
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
