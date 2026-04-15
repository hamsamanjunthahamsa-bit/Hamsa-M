import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background ambient orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 orb pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary-800/20 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3 orb-2 pointer-events-none"></div>

      <Header />
      
      <main>
        <Hero />
        <Skills />
        <Education />
        <Projects />
        <Experience />
      </main>

      <Footer />
    </div>
  )
}

export default App
