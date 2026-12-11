import { useRef, useState } from 'react'
import About from './components/About'
import Credentials from './components/Credentials'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import SelectedWork from './components/SelectedWork'
import Skills from './components/Skills'
import WorkDialog from './components/WorkDialog'

export default function App() {
  const [activeWork, setActiveWork] = useState(null)
  const trigger = useRef(null)

  function closeWork() {
    setActiveWork(null)
    requestAnimationFrame(() => trigger.current?.focus())
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <SelectedWork onSelectWork={setActiveWork} triggerRef={trigger} />
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
      </main>
      <Footer />
      {activeWork && <WorkDialog item={activeWork} onClose={closeWork} />}
    </>
  )
}
