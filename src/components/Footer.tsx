import Link from "next/link";
import Image from "next/image";
import { Mail, ShieldCheck, Globe } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Organization Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
                <Image
                  src="/images/lbrdc.png"
                  alt={`${siteConfig.organizationShort} Logo`}
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold text-white">{siteConfig.appName}</p>
                <p className="text-xs text-emerald-400">{siteConfig.organization}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Enterprise biometric timekeeping, employee attendance monitoring, Work-From-Home
              scheduling, Smart ID production, and kiosk fleet management built for{" "}
              {siteConfig.organization} ({siteConfig.organizationShort}).
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-emerald-400/90">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Compliant with Google API Services User Data Policy (Limited Use)</span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#platform" className="transition hover:text-white">
                  Core Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#ecosystem" className="transition hover:text-white">
                  Kiosk &amp; Mobile Ecosystem
                </Link>
              </li>
              <li>
                <Link href="/#google-oauth" className="transition hover:text-white">
                  Google Calendar Integration
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 transition hover:text-emerald-300"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Web Portal Sign-In
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Verification */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Legal, Privacy &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy-policy" className="transition hover:text-white">
                  Privacy Policy &amp; Google User Data
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="transition hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 text-emerald-400" />
                  {siteConfig.supportEmail}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Access to operational dashboards and employee records is restricted to authorized
              LBRDC personnel and designated system administrators.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.organization} ({siteConfig.organizationShort}). All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-slate-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
