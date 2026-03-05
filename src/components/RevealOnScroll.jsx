import { useRef, useState, useEffect } from 'react'

const defaultOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
}

export default function RevealOnScroll({ children, className = '', options = {} }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const opts = { ...defaultOptions, ...options }

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: opts.threshold, rootMargin: opts.rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [opts.threshold, opts.rootMargin])

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}
