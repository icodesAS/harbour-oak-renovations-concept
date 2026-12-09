import type { Metadata } from 'next'
import { Phone } from 'lucide-react'
import { CtaBand } from '@/components/home/cta-band'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { aboutPage, company, team } from '@/lib/data'

export const metadata: Metadata = {
  title: { absolute: 'About | Harbour & Oak Renovations' },
  description: `Family-run Sunshine Coast renovation builders since ${company.founded}. A team of ${company.teamSize} with ${company.homesRenovated} completed homes and a Kunda Park workshop.`,
}

export default function AboutPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="about-page-title" className="pt-16 md:pt-24">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
          <h1 id="about-page-title" className="type-h1 max-w-[14ch] text-balance lg:col-span-5">
            {aboutPage.title}
          </h1>
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            {aboutPage.introParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="type-body text-pretty text-muted-on-light">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </Section>

      <Section theme="dark" aria-labelledby="company-timeline-heading">
        <Container className="flex flex-col gap-12 md:gap-16">
          <h2 id="company-timeline-heading" className="type-h2 text-balance">
            {aboutPage.timelineHeading}
          </h2>

          <ol className="border-t border-line-dark">
            {aboutPage.timeline.map((milestone) => (
              <li
                key={milestone.year}
                className="grid grid-cols-1 gap-4 border-b border-line-dark py-8 md:grid-cols-12 md:gap-6 md:py-10"
              >
                <span className="font-display text-2xl font-semibold text-accent md:col-span-2">
                  {milestone.year}
                </span>
                <h3 className="type-h3 md:col-span-4">{milestone.title}</h3>
                <p className="type-body text-pretty text-muted-on-dark md:col-span-6">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section theme="light" aria-labelledby="principles-heading">
        <Container className="flex flex-col gap-12 md:gap-16">
          <h2 id="principles-heading" className="type-h2 text-balance">
            {aboutPage.principlesHeading}
          </h2>

          <ul className="border-t border-line-light">
            {aboutPage.principles.map((principle) => (
              <li
                key={principle.title}
                className="grid grid-cols-1 gap-4 border-b border-line-light py-8 md:grid-cols-12 md:gap-6 md:py-10"
              >
                <h3 className="type-h3 md:col-span-4">{principle.title}</h3>
                <p className="type-body text-pretty text-muted-on-light md:col-span-8">{principle.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section theme="light" surface id="team" aria-labelledby="team-heading" className="scroll-mt-[72px]">
        <Container className="flex flex-col gap-12 md:gap-16">
          <h2 id="team-heading" className="type-h2 text-balance">
            {aboutPage.teamHeading}
          </h2>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {team.map((member) => (
              <li key={member.name} className="flex flex-col gap-4">
                <Photo image={member.photo} ratio="3 / 4" sizes="(min-width: 768px) 25vw, 50vw" />
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col">
                    <h3 className="font-display text-lg font-semibold leading-snug">{member.name}</h3>
                    <p className="font-display text-sm text-muted-on-light">{member.role}</p>
                  </div>
                  <p className="font-body text-base leading-relaxed text-pretty text-muted-on-light">{member.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section theme="dark" aria-labelledby="licences-heading">
        <Container className="flex flex-col gap-10 md:gap-14">
          <h2 id="licences-heading" className="type-h2 text-balance">
            {aboutPage.licencesHeading}
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line-dark font-display text-sm text-muted-on-dark">
                  <th scope="col" className="py-4 pr-6 font-semibold">
                    Credential
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Reference
                  </th>
                  <th scope="col" className="py-4 pl-6 font-semibold">
                    Scope
                  </th>
                </tr>
              </thead>
              <tbody>
                {aboutPage.licences.map((row) => (
                  <tr key={row.item} className="border-b border-line-dark align-top">
                    <th scope="row" className="py-5 pr-6 font-display text-base font-semibold whitespace-nowrap">
                      {row.item}
                    </th>
                    <td className="px-6 py-5 font-display text-base text-accent whitespace-nowrap">
                      {row.reference}
                    </td>
                    <td className="py-5 pl-6 font-body text-base leading-relaxed text-pretty text-muted-on-dark">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="font-display text-sm text-muted-on-dark">{aboutPage.licencesNote}</p>
        </Container>
      </Section>

      <Section theme="light" aria-labelledby="workshop-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <Photo
                image={aboutPage.workshop.photo}
                ratio="4 / 3"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            <div className="flex flex-col gap-6 lg:col-span-6">
              <h2 id="workshop-heading" className="type-h2 text-balance">
                {aboutPage.workshop.heading}
              </h2>
              <p className="type-body text-pretty text-muted-on-light">{aboutPage.workshop.description}</p>

              <dl className="grid grid-cols-1 gap-4 border-y border-line-light py-5">
                <div className="flex flex-col gap-1">
                  <dt className="font-display text-sm text-muted-on-light">Address</dt>
                  <dd className="font-display text-base font-semibold">{company.address}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-display text-sm text-muted-on-light">Opening hours</dt>
                  <dd className="font-display text-base font-semibold">{company.hours}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-display text-sm text-muted-on-light">Parking</dt>
                  <dd className="font-body text-base leading-relaxed text-pretty text-muted-on-light">
                    {aboutPage.workshop.parkingNote}
                  </dd>
                </div>
              </dl>

              <a
                href={company.phoneHref}
                className="inline-flex min-h-12 items-center gap-2 self-start rounded-full font-display text-base font-semibold text-accent-on-light underline-offset-[6px] hover:underline"
              >
                <Phone aria-hidden="true" className="size-4 shrink-0" />
                Call {company.phone} to book a visit
              </a>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
