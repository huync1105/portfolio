import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

// Free image from Unsplash - https://unsplash.com
const BACKGROUND_IMAGE =
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=80'

function App() {
  return (
    <div className="min-h-screen relative">
      {/* Fixed background for entire app – visible behind all sections while scrolling */}
      <div className="fixed inset-0 z-0" aria-hidden>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${BACKGROUND_IMAGE})`,
            backgroundAttachment: 'fixed',
          }}
        />
        {/* Dark gradient overlay: stronger at top (hero contrast), lighter in middle (see image) */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom,
              rgba(15, 23, 42, 0.94) 0%,
              rgba(15, 23, 42, 0.82) 25%,
              rgba(15, 23, 42, 0.68) 50%,
              rgba(15, 23, 42, 0.72) 75%,
              rgba(15, 23, 42, 0.88) 100%)`,
            backgroundAttachment: 'fixed',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] bg-[size:40px_40px]"
          style={{ backgroundAttachment: 'fixed' }}
        />
      </div>

      <div className="relative z-10">
        <Nav />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>
    </div>
  )
}

export default App
