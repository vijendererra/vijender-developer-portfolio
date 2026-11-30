import { ArrowDown, Download, MapPin } from 'lucide-react'
import { contactLinks, profile } from '@/lib/portfolio-data'
import { GitHubIcon, LinkedInIcon } from './brand-icons'
import { Reveal } from './reveal'

export function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden pt-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-6 py-24">
        <Reveal>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            {profile.role} at {profile.company}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
            Full stack developer with <span className="text-foreground">{profile.experience}</span> of
            experience building enterprise applications with{' '}
            <span className="text-foreground">Angular, React, Node.js</span> and{' '}
            <span className="text-foreground">Micro Frontend</span> architectures.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={contactLinks.resume}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-lg border px-5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Get in touch
            </a>
            <div className="flex items-center gap-2">
              <a
                href={contactLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <GitHubIcon className="size-5" />
                <span className="sr-only">GitHub profile</span>
              </a>
              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <LinkedInIcon className="size-5" />
                <span className="sr-only">LinkedIn profile</span>
              </a>
            </div>
          </div>
        </Reveal>

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
        >
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          Scroll
        </a>
      </div>
    </section>
  )
}
