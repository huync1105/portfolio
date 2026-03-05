import RevealOnScroll from './RevealOnScroll'

const experiences = [
  {
    role: 'Middle Frontend Developer',
    company: 'Smart Solutions',
    period: 'Aug 2023 – Present',
    bullets: [
      'Built enterprise internal systems for MBBank',
      'Used Nx Monorepo and Micro Frontend architecture',
      'Angular 13, RxJS, SCSS, Module Federation',
      'Integrated REST APIs with Spring Boot backend',
    ],
  },
  {
    role: 'Junior Frontend Developer',
    company: 'Relipa',
    period: 'Sep 2022 – Aug 2023',
    bullets: [
      'Japanese outsourcing projects',
      'Angular + Java backend',
      'Implemented charts and maps using Chart.js and Google Maps APIs',
      'Code reviews and unit testing with Karma',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Harmony Enterprise Solutions',
    period: 'Jan 2022 – Sep 2022',
    bullets: [
      'Built modules using Angular 8',
      'Worked with Git and CI/CD workflows',
      'Learned clean code practices and team development',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16 md:py-24">
      <RevealOnScroll>
        <div className="section-inner">
          <h2 className="section-title">Experience</h2>

          {/* Single continuous timeline track */}
          <div className="relative">
            {/* Vertical line: full height, one continuous stroke */}
            <div
              className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-slate-500/80 rounded-full"
              aria-hidden
            />

            <ul className="space-y-8 sm:space-y-10">
              {experiences.map((exp) => (
                <li
                  key={`${exp.company}-${exp.period}`}
                  className="relative flex gap-4 sm:gap-5 pl-10 sm:pl-12"
                >
                  {/* Dot centered on the line */}
                  <div
                    className="absolute left-0 top-5 w-6 h-6 flex items-center justify-center shrink-0"
                    aria-hidden
                  >
                    <span className="w-3 h-3 rounded-full bg-coral-500 ring-4 ring-slate-800/80" />
                  </div>

                  <article className="glass-card flex-1 min-w-0 p-4 sm:p-5 md:p-6 transition-all duration-300 hover:shadow-card-hover">
                    <p className="text-slate-400 text-xs sm:text-sm mb-1.5 font-medium">
                      {exp.period}
                    </p>
                    <h3 className="text-base sm:text-lg font-semibold text-white break-words mb-2">
                      {exp.role} — {exp.company}
                    </h3>
                    <ul className="space-y-1.5 text-slate-300 text-xs sm:text-sm list-none">
                      {exp.bullets.map((bullet, j) => (
                        <li key={j} className="flex gap-2 min-w-0">
                          <span className="text-coral-400 shrink-0 mt-0.5">•</span>
                          <span className="min-w-0 break-words">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
