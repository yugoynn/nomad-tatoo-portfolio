import { useState } from 'react'
import { Defs } from './components/Ornaments.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Process from './components/Process.jsx'
import Showcase from './components/Showcase.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [service, setService] = useState('')

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Defs />
      <Hero />
      <main id="conteudo">
        <About />
        <Process />
        <Showcase onPick={setService} />
        <Contact service={service} onService={setService} />
      </main>
      <Footer />
    </>
  )
}
