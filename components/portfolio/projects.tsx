import { FolderGit2 } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { Section } from './section'

export function Projects() {
  return (
    <Section id="projects" index="04" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 100}>
            <article className="group flex h-full flex-col rounded-xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <FolderGit2 className="size-8 text-primary" aria-hidden="true" />
                <span className="font-mono text-xs text-muted-foreground">{project.client}</span>
              </div>
              <h3 className="text-xl font-semibold transition-colors group-hover:text-primary">{project.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{project.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
