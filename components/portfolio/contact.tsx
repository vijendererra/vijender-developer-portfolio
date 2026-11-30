import { ArrowUpRight, Mail } from 'lucide-react'
import { contactLinks } from '@/lib/portfolio-data'
import { GitHubIcon, LinkedInIcon } from './brand-icons'
import { Reveal } from './reveal'
import { Section } from './section'

const channels = [
  { label: 'Email', value: contactLinks.email, href: `mailto:${contactLinks.email}`, icon: Mail, external: false },
  { label: 'LinkedIn', value: 'linkedin.com/in/vijender-erra', href: contactLinks.linkedin, icon: LinkedInIcon, external: true },
  { label: 'GitHub', value: 'github.com/vijendererra', href: contactLinks.github, icon: GitHubIcon, external: true },
]

export function Contact() {
  return (
    <Section id="contact" index="06" title="Contact">
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl">
            {"Let's build something "}
            <span className="text-primary">great together.</span>
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            {"I'm open to new opportunities and collaborations. Reach out by email or connect with me on LinkedIn and GitHub."}
          </p>
        </Reveal>

        <Reveal delay={150}>
          <ul className="flex flex-col gap-3">
            {channels.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {label}
                    </span>
                    <span className="block font-medium">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
