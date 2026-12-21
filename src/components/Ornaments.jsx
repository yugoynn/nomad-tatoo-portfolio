import { useEffect, useRef } from 'react'

const STAR = 'M50 0C53 32 68 47 100 50 68 53 53 68 50 100 47 68 32 53 0 50 32 47 47 32 50 0Z'

export function Star({ className = '' }) {
  return (
    <svg className={`star ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path d={STAR} />
    </svg>
  )
}

// Mapa de gradiente aplicado às fotos: preto > oliva > laranja
export function Defs() {
  return (
    <svg className="defs" aria-hidden="true">
      <filter id="duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values=".33 .5 .17 0 0  .33 .5 .17 0 0  .33 .5 .17 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="table" tableValues=".07 .19 .42 .82 .93" />
          <feFuncG type="table" tableValues=".07 .19 .32 .32 .45" />
          <feFuncB type="table" tableValues=".065 .13 .2 .18 .3" />
        </feComponentTransfer>
      </filter>
      <clipPath id="arch" clipPathUnits="objectBoundingBox">
        <path d="M0 1V.4C0 .22 .28 .1 .5 0 .72 .1 1 .22 1 .4V1Z" />
      </clipPath>
    </svg>
  )
}

// Linhas de vitral nas laterais: desenham-se quando entram na tela
export function Tracery({ side }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('drawn')
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <svg ref={ref} className={`tracery ${side}`} viewBox="0 0 300 760" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
      <g className="lines">
        <path pathLength="1" d="M40 90V210C40 250 70 270 110 270H140V760" />
        <path pathLength="1" d="M160 270V640" />
        <path pathLength="1" d="M176 330V760" />
        <path pathLength="1" d="M40 30H300" />
        <path pathLength="1" d="M12 60V520C12 600 60 640 110 640V760" />
      </g>
      <g className="dots">
        <circle cx="160" cy="270" r="2.5" />
        <circle cx="160" cy="640" r="2.5" />
        <circle cx="176" cy="330" r="2.5" />
        <circle cx="12" cy="60" r="2.5" />
        <path transform="translate(18 8) scale(.44)" d={STAR} />
        <path transform="translate(75 605) scale(.7)" d={STAR} />
      </g>
    </svg>
  )
}

export function Divider({ children, id }) {
  return (
    <div className="divider">
      <h2 id={id}>{children}</h2>
    </div>
  )
}
