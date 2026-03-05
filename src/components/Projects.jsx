import RevealOnScroll from './RevealOnScroll'

const ICON_BASE = 'https://cdn.simpleicons.org'
const techIcons = {
  Angular: { slug: 'angular', color: 'DD0031' },
  'Ant Design': { slug: 'antdesign', color: '0170FE' },
  Nx: { slug: 'nx', color: '143055' },
  'Spring Boot': { slug: 'springboot', color: '6DB33F' },
  'Material UI': { slug: 'mui', color: '007FFF' },
}

const projects = [
  {
    title: 'Purchasing Assets Management System (PAMS)',
    description: 'Enterprise procurement platform for MB Bank',
    tech: 'Angular 13, Ant Design, Nx Micro Frontend, Spring Boot',
    techList: ['Angular', 'Ant Design', 'Nx', 'Spring Boot'],
  },
  {
    title: 'Collateral Management System (CMS)',
    description: 'Asset collateral management system',
    tech: 'Angular 13, Ant Design, Spring Boot',
    techList: ['Angular', 'Ant Design', 'Spring Boot'],
  },
  {
    title: 'Human Capital Management (HCM)',
    description: 'Enterprise HR training management system',
    tech: 'Angular 13, Ant Design, Nx Micro Frontend',
    techList: ['Angular', 'Ant Design', 'Nx'],
  },
  {
    title: 'Estate Management',
    description: 'Real estate analytics platform. Google Maps API integration.',
    tech: 'Angular 10, Material UI',
    techList: ['Angular', 'Material UI'],
  },
]

function TechIcons({ list }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2" aria-hidden>
      {list.map((name) => {
        const icon = techIcons[name]
        if (!icon) return null
        const src = `${ICON_BASE}/${icon.slug}/${icon.color}`
        return (
          <img
            key={name}
            src={src}
            alt=""
            width={20}
            height={20}
            className="w-5 h-5 rounded object-contain"
            loading="lazy"
            title={name}
          />
        )
      })}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16 md:py-24">
      <RevealOnScroll>
        <div className="section-inner">
          <h2 className="section-title">Projects</h2>
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="glass-card p-4 sm:p-6 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 min-w-0"
              >
                <h3 className="text-base sm:text-lg font-semibold text-white mb-2 break-words">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mb-3 sm:mb-4 break-words">
                  {project.description}
                </p>
                <TechIcons list={project.techList} />
                <p className="text-xs text-coral-400 font-medium break-words mt-2">
                  Tech: {project.tech}
                </p>
              </article>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
