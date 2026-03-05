import { useState } from 'react'

const FALLBACK_INITIALS = 'NCH'

export default function Hero() {
  const [avatarError, setAvatarError] = useState(false)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 text-center"
    >
      <div className="relative z-10 animate-fade-in section-inner">
        <div className="mb-4 sm:mb-6 inline-block">
          {avatarError ? (
            <div
              className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full bg-slate-600 flex items-center justify-center shadow-card ring-4 ring-slate-500 text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-300"
              aria-hidden
            >
              {FALLBACK_INITIALS}
            </div>
          ) : (
            <img
              src="/avatar.jpg"
              alt="Nguyen Cong Huy - Frontend Developer"
              onError={() => setAvatarError(true)}
              className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full object-cover shadow-card hover:shadow-card-hover transition-shadow duration-300 ring-4 ring-slate-500"
            />
          )}
        </div>
        <div className="border-b-2 border-slate-400/30 w-16 mx-auto mb-4" aria-hidden />
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
          Nguyen Cong Huy
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-coral-400 font-medium mb-3 sm:mb-4">
          Frontend Developer
        </p>
        <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto">
          Frontend Developer with 4+ years of experience building large-scale web applications.
          Specialized in Angular and micro frontend architecture, with experience in React and
          modern web technologies.
        </p>
      </div>
    </section>
  )
}
