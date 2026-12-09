import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { notFoundPage } from '@/lib/data'

export default function NotFound() {
  const [primary, ...secondary] = notFoundPage.links

  return (
    <Section theme="dark" aria-labelledby="nf-title" className="pt-16 md:pt-24">
      <Container className="flex flex-col items-start gap-8">
        <h1 id="nf-title" className="type-h1 text-balance">
          {notFoundPage.title}
        </h1>
        <p className="type-body text-pretty text-muted-on-dark">{notFoundPage.body}</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={primary.href}>{primary.label}</Button>
          {secondary.map((link) => (
            <Button key={link.href} href={link.href} variant="secondary" className="text-text-on-dark">
              {link.label}
            </Button>
          ))}
        </div>
      </Container>
    </Section>
  )
}
