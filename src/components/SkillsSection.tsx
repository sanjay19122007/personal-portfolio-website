import { Code2, Database, Globe, Network, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  const iconClass = 'h-5 w-5 text-blue-600';
  switch (name) {
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'network':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600">Technical Skills</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
            Core Technologies &amp; Foundations
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Programming languages, web fundamentals, algorithmic problem solving, databases, and engineering tools I work with.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className={`rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-blue-300 ${
                category.id === 'dsa' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-blue-50/70">
                  <CategoryIcon name={category.iconName} />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-950">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-sm font-medium text-slate-800 whitespace-nowrap"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
