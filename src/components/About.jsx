import RevealOnScroll from './RevealOnScroll'

export default function About() {
  const points = [
    '4+ years experience in frontend development',
    'Experience building enterprise systems',
    'Strong background in Angular ecosystem and scalable architecture',
    'Experience working with React and Next.js',
    'Familiar with backend technologies and full-stack collaboration',
  ]

  return (
    <section id="about" className="py-12 sm:py-16 md:py-24">
      <RevealOnScroll>
        <div className="section-inner">
          <h2 className="section-title">About</h2>
          <div className="glass-card p-4 sm:p-6 md:p-8">
            <p className="text-slate-300 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
              Professional introduction to my background and focus in frontend development.
            </p>
            <ul className="space-y-2 sm:space-y-3">
              {points.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-slate-300 text-sm sm:text-base"
                >
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-coral-500 shrink-0"
                    aria-hidden
                  />
                  <span className="min-w-0 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
