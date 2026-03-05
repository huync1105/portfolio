import RevealOnScroll from './RevealOnScroll'

// Simple Icons CDN: https://cdn.simpleicons.org/{slug}/{color}
const ICON_BASE = 'https://cdn.simpleicons.org'
const skillIconMap = {
  JavaScript: { slug: 'javascript', color: 'F7DF1E' },
  TypeScript: { slug: 'typescript', color: '3178C6' },
  Java: { slug: 'openjdk', color: 'ED8B00' },
  Angular: { slug: 'angular', color: 'DD0031' },
  ReactJS: { slug: 'react', color: '61DAFB' },
  NextJS: { slug: 'nextdotjs', color: '000000', darkColor: 'FFFFFF' },
  NestJS: { slug: 'nestjs', color: 'E0234E' },
  'Spring Boot': { slug: 'springboot', color: '6DB33F' },
  TailwindCSS: { slug: 'tailwindcss', color: '06B6D4' },
  PrimeNG: { slug: 'primeng', color: 'FFD93D' },
  'Material UI': { slug: 'mui', color: '007FFF' },
  'Ant Design': { slug: 'antdesign', color: '0170FE' },
  'Nx Monorepo': { slug: 'nx', color: '143055' },
  'Micro Frontend': { slug: 'webcomponentsdotorg', color: '29ABE2' },
  Git: { slug: 'git', color: 'F05032' },
  'CI/CD': { slug: 'githubactions', color: '2088FF' },
  'REST APIs': { slug: 'openapiinitiative', color: '6BA539' },
}

const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'Java'],
  },
  {
    title: 'Frontend Frameworks',
    items: ['Angular', 'ReactJS', 'NextJS'],
  },
  {
    title: 'Backend & Fullstack',
    items: ['NestJS', 'Spring Boot'],
  },
  {
    title: 'UI Libraries',
    items: ['TailwindCSS', 'PrimeNG', 'Material UI', 'Ant Design'],
  },
  {
    title: 'Architecture / Tools',
    items: ['Nx Monorepo', 'Micro Frontend', 'Git', 'CI/CD', 'REST APIs'],
  },
]

function SkillChip({ name }) {
  const icon = skillIconMap[name]
  const src = icon
    ? `${ICON_BASE}/${icon.slug}/${icon.color}${icon.darkColor ? `/${icon.darkColor}` : ''}`
    : null

  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 rounded-lg bg-slate-700/80 text-slate-200 text-xs sm:text-sm">
      {src ? (
        <img
          src={src}
          alt=""
          width={18}
          height={18}
          className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 rounded-sm object-contain"
          loading="lazy"
        />
      ) : (
        <span
          className="w-4 h-4 sm:w-[18px] sm:h-[18px] rounded bg-slate-600 flex items-center justify-center text-[10px] font-bold shrink-0 text-slate-200"
          aria-hidden
        >
          {name.charAt(0)}
        </span>
      )}
      <span>{name}</span>
    </span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16 md:py-24">
      <RevealOnScroll>
        <div className="section-inner">
          <h2 className="section-title">Skills</h2>
          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => (
              <div
                key={group.title}
                className="glass-card p-4 sm:p-5 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 min-w-0"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <h3 className="text-xs sm:text-sm font-semibold text-coral-400 uppercase tracking-wide mb-2 sm:mb-3">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <SkillChip name={skill} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
