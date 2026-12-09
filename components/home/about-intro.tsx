import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { company, team } from '@/lib/data'

export function AboutIntro() {
  return (
    <Section theme="light" aria-labelledby="about-heading">
      <Container className="flex flex-col gap-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 id="about-heading" className="type-h2 text-balance lg:col-span-5">
            A small team that stays on your site.
          </h2>
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            <p className="type-body text-pretty">
              Dan Mercer founded Harbour &amp; Oak in {company.founded} after 15 years as a carpenter on Sunshine
              Coast homes. He holds the builder licence for every job we sign, and he visits every site himself
              before we quote.
            </p>
            <p className="type-body text-pretty text-muted-on-light">
              One site supervisor means Callum Reed opens your site at 7 am, checks each trade’s work before they
              leave and locks up at 4:30 pm. You get his mobile number on day one, and the same person answers it
              until handover.
            </p>
            <Button href="/about#team" variant="secondary" className="self-start text-accent-on-light">
              Meet the team
            </Button>
          </div>
        </div>

        <ul className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 md:pb-0">
          {team.map((member) => (
            <li key={member.name} className="flex w-[68%] shrink-0 snap-start flex-col gap-3 sm:w-[42%] md:w-auto">
              <Photo image={member.photo} ratio="3 / 4" sizes="(min-width: 768px) 25vw, 68vw" />
              <div className="flex flex-col">
                <span className="font-display text-base font-semibold">{member.name}</span>
                <span className="font-display text-sm text-muted-on-light">{member.role}</span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
