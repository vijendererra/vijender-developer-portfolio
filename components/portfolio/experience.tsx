import { projects } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { Section } from './section'

export function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <Reveal>
        <ol className="relative border-l border-border pl-8">
          <li className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[37px] top-1.5 size-[10px] rounded-full bg-primary ring-4 ring-primary/20"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-semibold">
                Full Stack Developer <span className="text-primary">@ Infosys</span>
              </h3>
              <p className="font-mono text-sm text-muted-foreground">
                <time dateTime="2019-07">July 2019</time> – Present
              </p>
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              Building enterprise web applications for clients including Verizon and Wells Fargo, using
              Angular, React, Node.js and Micro Frontend architecture.
            </p>
            <h4 className="mt-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Key projects
            </h4>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {projects.map((project) => (
                <li key={project.name} className="flex items-center justify-between rounded-lg border bg-card px-4 py-3">
                  <span className="font-medium">{project.name}</span>
                  <span className="text-sm text-muted-foreground">{project.client}</span>
                </li>
              ))}
            </ul>
          </li>
        </ol>
      </Reveal>
    </Section>
  )
}
