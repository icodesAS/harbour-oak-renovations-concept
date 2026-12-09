import Link from 'next/link'
import { BrandMark } from '@/components/site/brand-mark'
import { Container } from '@/components/ui/container'
import {
  company,
  footerAreas,
  footerColumns,
  legalLinks,
  socialLinks,
} from '@/lib/data'

const headingClass = 'font-display text-[15px] font-semibold text-text-on-dark'
const linkClass =
  'inline-flex min-h-12 items-center rounded-sm font-display text-[15px] text-muted-on-dark transition-colors duration-200 hover:text-text-on-dark'

export function SiteFooter() {
  return (
    <footer className="border-t border-line-dark bg-bg-dark pb-[calc(112px+env(safe-area-inset-bottom))] pt-20 text-text-on-dark md:pb-12 md:pt-24">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-[62ch] flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 self-start rounded-sm font-display text-3xl font-semibold tracking-tight"
            >
              <BrandMark className="size-9" />
              <span>{company.shortName}</span>
            </Link>
            <p className="font-body text-[17px] leading-relaxed text-muted-on-dark text-pretty">
              A family-run builder in Kunda Park, renovating kitchens, bathrooms and whole homes across the
              Sunshine Coast since {company.founded}. Our team of {company.teamSize} has finished{' '}
              {company.homesRenovated} homes, each under a fixed-price contract.
            </p>
          </div>
          <div className="flex flex-col font-display text-xl font-semibold md:items-end">
            <a href={company.phoneHref} className="inline-flex min-h-12 items-center rounded-sm hover:underline underline-offset-[6px]">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="inline-flex min-h-12 items-center rounded-sm hover:underline underline-offset-[6px]">
              {company.email}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line-dark pt-12 md:grid-cols-12">
          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={`Footer ${col.heading.toLowerCase()}`} className="flex flex-col gap-3 md:col-span-2">
              <h2 className={headingClass}>{col.heading}</h2>
              <ul className="flex flex-col">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="flex flex-col gap-3 md:col-span-2">
            <h2 className={headingClass}>Areas</h2>
            <ul className="flex flex-col">
              {footerAreas.map((area) => (
                <li key={area} className="flex min-h-12 items-center font-display text-[15px] text-muted-on-dark">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 flex flex-col gap-3 md:col-span-4">
            <h2 className={headingClass}>Contact</h2>
            <address className="flex flex-col not-italic">
              <span className="flex min-h-12 items-center font-display text-[15px] text-muted-on-dark">
                {company.address}
              </span>
              <a href={company.phoneHref} className={linkClass}>
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className={linkClass}>
                {company.email}
              </a>
              <span className="flex min-h-12 items-center font-display text-[15px] text-muted-on-dark">
                {company.hours}
              </span>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-line-dark pt-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p className="font-display text-sm text-muted-on-dark">
              © {company.currentYear} {company.name}
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`${linkClass} text-sm`}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-sm`}>
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-1 font-display text-sm leading-relaxed text-muted-on-dark">
            <p>
              {company.licence} · {company.abn}
            </p>
            <p>Concept design for demonstration. Harbour &amp; Oak Renovations is not a real business.</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
