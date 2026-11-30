import { profile } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { Section } from './section'

const facts = [
  { label: 'Role', value: profile.role },
  { label: 'Experience', value: profile.experience },
  { label: 'Company', value: profile.company },
  { label: 'Location', value: profile.location },
]

export function About() {
  return (
    <Section id="about" index="01" title="About Me">
      <div className="grid gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            <p>
              {"I'm"} {profile.name}, a {profile.role} based in {profile.location}. I have{' '}
              {profile.experience} of experience and have been working at {profile.company} since July
              2019.
            </p>
            <p>
              My work spans the full stack: building frontends with Angular and React, backend services
              with Node.js and Express, and data layers with MongoDB. I have delivered enterprise projects
              for clients including Verizon and Wells Fargo.
            </p>
            <p>
              I work with Micro Frontend and Module Federation architectures, and use AI-assisted tools
              such as GitHub Copilot and Cursor AI in my daily development workflow.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150} className="md:col-span-2">
          <dl className="divide-y rounded-xl border bg-card">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-center justify-between gap-4 px-5 py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="text-right text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
