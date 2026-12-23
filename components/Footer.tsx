import Link from "next/link";
import Container from "@/components/Container";
import Logo from "@/components/Logo";
import Icon from "@/components/Icon";
import { services as staticServices } from "@/content/services";
import type { SiteData } from "@/lib/cms/site";

const quickLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Projects", href: "/projects" },
  { label: "QCDD License Renewal", href: "/qatar-civil-defence-department" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Request a Quotation", href: "/request-for-quotation" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

const socialIcons: Record<string, React.ReactNode> = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
};

export default function Footer({
  site,
  services = staticServices,
}: {
  site: SiteData;
  services?: { name: string; slug: string }[];
}) {
  const year = new Date().getFullYear();
  const socialLinks = [
    { label: "LinkedIn", href: site.social.linkedin },
    { label: "Facebook", href: site.social.facebook },
    { label: "Instagram", href: site.social.instagram },
    { label: "X", href: site.social.x },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="border-t-[3px] border-[var(--color-brand-500)] bg-[var(--surface-alt)] text-[var(--body)]">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Brand + blurb + social */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[0.9rem] leading-relaxed text-[var(--ink-500)]">
              {site.description ||
                "QCDD-certified fire protection and MEP contractor in Doha, Qatar — fire alarms, pumps, sprinklers, leak detection, HVAC, ACMV and electrical services, engineered to NFPA standards."}
            </p>
            {socialLinks.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href!}
                    aria-label={s.label}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--ink-700)] transition-all hover:border-[var(--color-brand-500)] hover:bg-[var(--color-brand-500)] hover:text-white shadow-xs"
                  >
                    {socialIcons[s.label] ?? (
                      <span className="text-[0.7rem] font-bold">{s.label.slice(0, 2)}</span>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              Services
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-[0.9rem] text-[var(--ink-500)]">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/${svc.slug}`}
                    className="transition-colors hover:text-[var(--accent-strong)]"
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h2 className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              Company
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-[0.9rem] text-[var(--ink-500)]">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors hover:text-[var(--accent-strong)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* NAP + hours */}
          <div>
            <h2 className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              Get in Touch
            </h2>
            <address className="mt-4 flex flex-col gap-3 text-[0.9rem] not-italic text-[var(--ink-500)]">
              <span className="flex items-start gap-2.5">
                <Icon name="map-pin" size={17} className="mt-0.5 text-[var(--accent-strong)]" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}, {site.address.city}, {site.address.country}
                </span>
              </span>
              <a
                href={site.phoneHref}
                className="flex items-center gap-2.5 hover:text-[var(--accent-strong)]"
              >
                <Icon name="phone" size={17} className="text-[var(--accent-strong)]" />
                {site.phone}
              </a>
              <a
                href={site.mobileHref}
                className="flex items-center gap-2.5 hover:text-[var(--accent-strong)]"
              >
                <Icon name="phone" size={17} className="text-[var(--accent-strong)]" />
                {site.mobile} (Mobile)
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 hover:text-[var(--accent-strong)]"
              >
                <Icon name="mail" size={17} className="text-[var(--accent-strong)]" />
                {site.email}
              </a>
              {site.hours.length > 0 && (
                <span className="flex items-start gap-2.5">
                  <Icon name="clock" size={17} className="mt-0.5 text-[var(--accent-strong)]" />
                  <span>
                    {site.hours.map((h) => (
                      <span key={h.days} className="block">
                        {h.days}: {h.time}
                      </span>
                    ))}
                  </span>
                </span>
              )}
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-[0.82rem] text-[var(--body)] sm:flex-row">
          <p>
            © {year} {site.legalName}. Part of {site.group}. All rights reserved.
          </p>
          <ul className="flex items-center gap-5">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-[var(--accent-strong)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
