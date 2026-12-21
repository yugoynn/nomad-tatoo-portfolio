import { useEffect, useState } from 'react'
import { images, studio, styles } from '../data/content.js'
import { Star } from './Ornaments.jsx'

const LINKS = [
  ['O estúdio', '#estudio'],
  ['Processo', '#processo'],
  ['Portfólio', '#portfolio'],
  ['Serviços', '#servicos'],
]

export default function Hero() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="hero" id="topo">
      <div className="hero-photo">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet={images.heroMobile} />
          <img className="duo" src={images.hero} srcSet={images.heroSet} sizes="max(100vw, 160vh)" alt="Pessoa de costas segurando o cabelo, com uma coluna de espinhos tatuada" fetchPriority="high" />
        </picture>
      </div>

      <nav className={`nav ${open ? 'open' : ''}`} aria-label="Principal">
        <a className="mark" href="#topo" aria-label="Nomad, início">
          <Star />
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <div className="nav-links" id="menu">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contato" onClick={() => setOpen(false)}>Agendar</a>
        </div>
      </nav>

      <ul className="hero-tags">
        {styles.map((s) => <li key={s.name}>{s.name}</li>)}
      </ul>

      <h1 className="hero-word">
        <span>{studio.name}</span>
        <small className="sr">, estúdio de tatuagem autoral</small>
      </h1>
    </header>
  )
}
