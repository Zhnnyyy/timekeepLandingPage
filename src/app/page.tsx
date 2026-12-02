import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Cpu,
  FileCheck2,
  Fingerprint,
  Globe,
  IdCard,
  Lock,
  MapPin,
  Printer,
  ScanFace,
  Server,
  ShieldCheck,
  Smartphone,
  Tablet,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const coreModules = [
  {
    icon: Clock,
    title: "Daily Attendance & Audit Trails",
    description:
      "Real-time Daily Time Records (DTR), bulk attendance migration, manual upload logs, error-capture verification, and comprehensive audit trail summaries for HR and payroll.",
    tags: ["DTR Reports", "Excel / PDF Export", "Audit Logs"],
  },
  {
    icon: Users,
    title: "Area Monitoring & Workforce Rules",
    description:
      "Centralized employee directory, movement history, batch shift scheduling, satellite office locations, attendance rules, signatories, and payroll grouping.",
    tags: ["Batch Shifts", "Satellite Sites", "RBAC"],
  },
  {
    icon: FileCheck2,
    title: "Work-From-Home & Document Portal",
    description:
      "Employee self-service portal for submitting Work-From-Home (WFH) requests, multi-level supervisor approvals, and uploaded HR document requests.",
    tags: ["WFH Approval", "HR Forms", "Self-Service"],
  },
  {
    icon: CalendarCheck,
    title: "Google Calendar & Holiday Sync",
    description:
      "Synchronizes official Philippine holidays, work suspensions, shift advisories, and organizational events directly via Google Calendar API v3 in Asia/Manila (UTC+8).",
    tags: ["Google Calendar API", "PH Holidays", "Asia/Manila"],
  },
  {
    icon: IdCard,
    title: "IAR Builder & Smart ID Designer",
    description:
      "Visual Individual Attendance Record (IAR) template builder and Smart ID card layout designer with QR/barcode encoding connected to local card printers.",
    tags: ["IAR Designer", "QR / Barcode", "Smart ID"],
  },
  {
    icon: MapPin,
    title: "GPS & Reverse Geocoding Verification",
    description:
      "Location-verified mobile check-ins powered by Google Maps and reverse geocoding so field assignments and remote work logs remain verifiable.",
    tags: ["Geofencing", "Field Check-In", "Google Maps"],
  },
];

const ecosystemPillars = [
  {
    badge: "Web Platform",
    title: "LBRDC Timekeeping Portal & API",
    subtitle: "Next.js Web Dashboard + Real-Time Backend",
    icon: Globe,
    accent: "from-[#00593B] to-emerald-700",
    points: [
      "Role-scoped dashboards for Area Monitoring, Management, Audit, and System Administration",
      "Real-time WebSocket (Socket.IO) device telemetry and instant attendance synchronization",
      "Automated email notifications, scheduled queues, and encrypted object storage",
    ],
  },
  {
    badge: "S-Timekeeping",
    title: "Standalone Biometric Kiosk Suite",
    subtitle: "STimekeeping • Face Service • Fingerprint Service",
    icon: Tablet,
    accent: "from-emerald-700 to-teal-700",
    points: [
      "Locked-down Android Device Owner kiosks built for 24/7 branch & satellite deployment",
      "Modular Facial Recognition (sfaceservice) and USB Fingerprint (sfpservice) biometric verification",
      "Offline-resilient local database with automatic cloud synchronization upon reconnect",
    ],
  },
  {
    badge: "Zhentinel Suite",
    title: "Device Protection, Deployment & Printing",
    subtitle: "ZhentinelProtector • ZhentinelHub • ZhentinelPrintService",
    icon: Cpu,
    accent: "from-slate-800 to-slate-900",
    points: [
      "ZhentinelProtector: 24/7 kiosk battery charge protection, thermal cutoff, and power-outage tracking",
      "ZhentinelHub: Private release fleet deployment, silent updates, rollback, and kiosk provisioning",
      "ZhentinelPrintService: Native Windows service for SMART ID card printer hardware integration",
    ],
  },
  {
    badge: "I-Timekeeping",
    title: "Mobile Employee Companion",
    subtitle: "Android Mobile App for Field & Remote Staff",
    icon: Smartphone,
    accent: "from-amber-600 to-amber-700",
    points: [
      "Dedicated mobile attendance client for authorized field personnel and Work-From-Home employees",
      "GPS-tagged clock-in/clock-out with live reverse-geocoded address capture",
      "Seamless account provisioning and status notifications managed from the Web Admin Portal",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-80" />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(5,150,105,0.65) 0%, rgba(0,89,59,0.2) 50%, transparent 75%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-[#00593B]">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                <span>
                  Official Enterprise Platform • {siteConfig.organization}
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Unified Biometric{" "}
                <span className="text-[#00593B]">Timekeeping</span> &amp;
                Workforce Attendance
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="font-semibold text-slate-900">
                  {siteConfig.appName}
                </strong>{" "}
                is the internal workforce attendance, biometric kiosk, mobile
                timekeeping, Smart ID production, and Google Calendar scheduling
                system operated by{" "}
                <strong className="font-semibold text-slate-900">
                  {siteConfig.organization} ({siteConfig.organizationShort})
                </strong>
                .
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={siteConfig.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00593B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00452e]"
                >
                  Access Web Portal
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <Link
                  href="/#google-oauth"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs transition hover:border-emerald-700/40 hover:bg-emerald-50/50 hover:text-[#00593B]"
                >
                  Google API &amp; Data Usage
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Authorized LBRDC Personnel Only
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Asia/Manila (UTC+8) Synchronized
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Google API Limited Use Compliant
                </span>
              </div>
            </div>

            {/* Hero Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-emerald-950/5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00593B]/10 p-2">
                      <Image
                        src="/images/lbrdc.png"
                        alt="LBRDC Official Seal"
                        width={36}
                        height={36}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {siteConfig.appName} Suite
                      </p>
                      <p className="text-xs text-slate-500">
                        Integrated Web, Kiosk &amp; Mobile Architecture
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Enterprise
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                    <div className="flex items-center gap-2 text-[#00593B]">
                      <ScanFace className="h-4 w-4" />
                      <span className="text-xs font-bold">Face &amp; Biometrics</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                      On-device facial recognition and USB fingerprint services
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                    <div className="flex items-center gap-2 text-[#00593B]">
                      <CalendarCheck className="h-4 w-4" />
                      <span className="text-xs font-bold">Calendar Sync</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                      Google Calendar v3 holidays, WFH &amp; shift advisories
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                    <div className="flex items-center gap-2 text-[#00593B]">
                      <BatteryCharging className="h-4 w-4" />
                      <span className="text-xs font-bold">Zhentinel Guard</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                      24/7 kiosk battery protection &amp; fleet app manager
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                    <div className="flex items-center gap-2 text-[#00593B]">
                      <Printer className="h-4 w-4" />
                      <span className="text-xs font-bold">Smart ID Print</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                      Smart ID designer &amp; Windows card print service
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-emerald-900/10 bg-[#00593B] p-4 text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-emerald-200">
                      Portal Domain
                    </span>
                    <span className="font-mono text-[11px] text-amber-300">
                      TLS / HTTPS
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-white/95 truncate">
                    {siteConfig.portalUrl}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PLATFORM CAPABILITIES */}
      <section id="platform" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00593B]">
            Platform Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            End-to-End Attendance &amp; Workforce Governance
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Designed specifically for LBRDC&apos;s branch offices, satellite
            deployments, and remote workforce—combining strict attendance audit
            controls with streamlined HR reporting.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:border-emerald-700/30 hover:shadow-md"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#00593B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {mod.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* MULTI-PLATFORM ECOSYSTEM */}
      <section
        id="ecosystem"
        className="border-y border-slate-200 bg-white py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#00593B]">
              System Architecture
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Four Integrated Pillars Across Web, Kiosk &amp; Mobile
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every component of the {siteConfig.appName} ecosystem connects
              securely to a centralized backend for synchronized employee
              templates, schedules, attendance logs, and device health.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ecosystemPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 shadow-2xs"
                >
                  <div
                    className={`bg-gradient-to-r ${pillar.accent} px-6 py-5 text-white`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide">
                        {pillar.badge}
                      </span>
                      <Icon className="h-5 w-5 text-white/90" />
                    </div>
                    <h3 className="mt-3 text-xl font-bold">{pillar.title}</h3>
                    <p className="mt-0.5 text-xs text-white/80">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <ul className="space-y-3 p-6">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GOOGLE OAUTH & API DATA TRANSPARENCY SECTION (CRITICAL FOR GOOGLE VERIFICATION) */}
      <section
        id="google-oauth"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="overflow-hidden rounded-3xl border border-emerald-900/15 bg-white shadow-lg shadow-emerald-950/5">
          <div className="border-b border-slate-200 bg-gradient-to-r from-[#00593B] to-[#047857] px-6 py-8 text-white sm:px-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-100">
              <ShieldCheck className="h-4 w-4 text-amber-300" />
              Google OAuth &amp; API Transparency
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              How {siteConfig.appName} Uses Google APIs &amp; User Data
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
              In compliance with Google&apos;s OAuth 2.0 Verification and API
              Services User Data Policy, this section transparently discloses
              the exact Google API permissions requested by{" "}
              <strong>{siteConfig.appName}</strong> and how authorized calendar
              data is handled.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12">
            {/* Scopes & Purpose */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Requested Google API Scope
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Google OAuth integration is optional and limited exclusively
                  to authorized LBRDC administrators who connect an
                  organizational Google Calendar.
                </p>
              </div>

              {siteConfig.googleScopes.map((item) => (
                <div
                  key={item.scope}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {item.title}
                    </span>
                    <code className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#00593B]">
                      {item.scope}
                    </code>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.purpose}
                  </p>
                </div>
              ))}

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                <h4 className="text-sm font-bold text-amber-950">
                  Google API Services User Data Policy — Limited Use Disclosure
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-amber-950/90">
                  <strong>{siteConfig.appName}</strong>&apos;s use and transfer
                  to any other app of information received from Google APIs will
                  adhere to the{" "}
                  <a
                    href="https://developers.google.com/terms/api-services-user-data-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#00593B] underline underline-offset-2 hover:text-emerald-700"
                  >
                    Google API Services User Data Policy
                  </a>
                  , including the Limited Use requirements.
                </p>
              </div>
            </div>

            {/* Security Commitments & Revocation */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <Lock className="h-4 w-4 text-[#00593B]" />
                  Data Protection Guarantees
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      <strong>No Third-Party Selling or Ads:</strong> Google
                      Calendar data is never sold, shared with data brokers, or
                      used for advertising.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      <strong>No AI/ML Model Training:</strong> Data retrieved
                      from Google APIs is never used to develop, improve, or
                      train generalized AI or machine learning models.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      <strong>Server-Side Token Security:</strong> OAuth tokens
                      are stored strictly server-side with encrypted HTTPS/TLS
                      transport.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      <strong>Instant User Revocation:</strong> Administrators
                      may revoke Google Calendar access at any time via{" "}
                      <a
                        href="https://myaccount.google.com/permissions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#00593B] underline underline-offset-2"
                      >
                        Google Account Permissions
                      </a>
                      .
                    </span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#00593B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#00452e]"
                  >
                    Read Full Privacy Policy
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/terms-of-service"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY & SUPPORT STRIP */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#00593B]">
                <span className="inline-flex items-center gap-1.5">
                  <Fingerprint className="h-4 w-4" /> Biometric Verification
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Server className="h-4 w-4" /> Role-Based Access Control
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-4 w-4" /> Encrypted Transport
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                Authorized LBRDC Access &amp; Technical Support
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Need account provisioning, kiosk device onboarding, data
                deletion assistance, or Google Calendar integration support?
                Contact the LBRDC Software &amp; IT Administration team.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <a
                href={siteConfig.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00593B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#00452e] md:w-auto"
              >
                Sign In to Portal
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 md:w-auto"
              >
                Contact {siteConfig.supportEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
