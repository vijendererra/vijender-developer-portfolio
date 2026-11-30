import { skillGroups } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { Section } from './section'

export function Skills() {
  return (
    <Section id="skills" index="02" title="Technical Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 75}>
            <div className="h-full rounded-xl border bg-card p-6 transition-colors hover:border-primary/40">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-primary">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-md bg-secondary px-3 py-1.5 text-sm">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
