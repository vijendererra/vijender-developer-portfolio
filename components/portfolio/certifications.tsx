import { BadgeCheck } from 'lucide-react'
import { GitHubIcon } from './brand-icons'
import { Reveal } from './reveal'
import { Section } from './section'

export function Certifications() {
  return (
    <Section id="certifications" index="05" title="Certifications">
      <Reveal>
        <div className="flex flex-col gap-6 rounded-xl border bg-card p-6 sm:flex-row sm:items-center md:p-8">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GitHubIcon className="size-8" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold">GitHub Copilot Certification</h3>
            <p className="mt-1 text-muted-foreground">Issued by GitHub &middot; Exam GH-300</p>
          </div>
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-primary/40 px-3 py-1 font-mono text-xs text-primary sm:self-center">
            <BadgeCheck className="size-4" aria-hidden="true" />
            Certified
          </span>
        </div>
      </Reveal>
    </Section>
  )
}
