import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { styles, works } from '../data/content.js'
import { Divider } from './Ornaments.jsx'

const QUERIES = ['(min-width: 1000px)', '(min-width: 640px)']

function subscribe(cb) {
  const lists = QUERIES.map((q) => window.matchMedia(q))
  lists.forEach((l) => l.addEventListener('change', cb))
  return () => lists.forEach((l) => l.removeEventListener('change', cb))
}

function columnCount() {
  if (window.matchMedia(QUERIES[0]).matches) return 6
  return window.matchMedia(QUERIES[1]).matches ? 4 : 2
}

// Coloca cada foto na coluna mais curta, para as bases terminarem próximas
function split(list, count) {
  const cols = Array.from({ length: count }, () => ({ h: 0, items: [] }))
  list.forEach((w, index) => {
    const col = cols.reduce((a, b) => (b.h < a.h ? b : a))
    col.items.push({ ...w, index })
    col.h += 1 / w.ratio + 0.08
  })
  return cols.map((c) => c.items)
}

export default function Showcase({ onPick }) {
  const count = useSyncExternalStore(subscribe, columnCount)
  const [style, setStyle] = useState(null)
  const [active, setActive] = useState(null)

  const pick = (name) => {
    setStyle(name === style ? null : name)
    onPick(name === style ? '' : name) // já deixa o estilo escolhido no formulário
  }

  const current = styles.find((s) => s.name === style)
  const list = current ? works.filter((w) => w.style === style) : works
  const columns = current ? Math.min(count, 4) : count

  return (
    <section className="showcase" id="portfolio" aria-labelledby="portfolio-t">
      <div className="showcase-head">
        <p className="label">Portfólio</p>
        <h2 className="title big" id="portfolio-t">Trabalhos na pele</h2>
        <p className="body">Braços, mãos, ombros e costas. Abra uma foto para vê-la inteira e em suas cores originais.</p>
      </div>

      <div className="services" id="servicos">
        <Divider id="servicos-t">O que fazemos</Divider>
        <div className="options" role="group" aria-labelledby="servicos-t">
          {styles.map((s) => (
            <button
              key={s.name}
              type="button"
              className="option"
              aria-pressed={s.name === style}
              onClick={() => pick(s.name)}
            >
              <span className="option-name">{s.name}</span>
              <span className="option-where">{s.where}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`wall ${current ? 'filtered' : ''}`} key={style ?? 'todas'} style={{ '--cols': columns }}>
        {split(list, columns).map((items, c) => (
          <div className="wall-col" key={c}>
            {items.map((w) => (
              <button
                key={w.src}
                type="button"
                className="tile"
                style={{ aspectRatio: w.ratio }}
                onClick={() => setActive(w.index)}
                aria-label={`Ampliar foto: ${w.alt}`}
              >
                <img src={w.src} alt="" loading="lazy" style={{ objectPosition: w.pos }} />
                <img className="bw" src={w.src} alt="" loading="lazy" style={{ objectPosition: w.pos }} />
              </button>
            ))}
          </div>
        ))}
      </div>

      {active !== null && <Lightbox list={list} index={active} onChange={setActive} />}
    </section>
  )
}

function Lightbox({ list, index, onChange }) {
  const ref = useRef(null)
  const work = list[index]
  const go = (step) => onChange((i) => (i + step + list.length) % list.length)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Foto ampliada"
      onCancel={(e) => {
        e.preventDefault()
        onChange(null)
      }}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
    >
      <img key={work.src} src={work.src} alt={work.alt} />
      <div className="lightbox-bar">
        <button type="button" onClick={() => go(-1)}>Anterior</button>
        <span aria-live="polite">{index + 1} de {list.length}</span>
        <button type="button" onClick={() => go(1)}>Próxima</button>
        <button type="button" onClick={() => onChange(null)}>Fechar</button>
      </div>
    </dialog>
  )
}
