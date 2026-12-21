import { images } from '../data/content.js'
import { Star, Tracery } from './Ornaments.jsx'

export default function About() {
  return (
    <section className="about" id="estudio" aria-labelledby="estudio-t">
      <Tracery side="left" />
      <Tracery side="right" />
      <Star className="about-star" />
      <div className="studio-photo">
        <img className="duo" src={images.studio} alt="Sala de um estúdio de tatuagem, com sofá antigo, espelho e desenhos emoldurados" loading="lazy" />
      </div>
      <p className="label">Sobre o estúdio</p>
      <h2 className="title" id="estudio-t">Desenho feito à mão, marcado para ficar</h2>
      <p className="body">
        Buscamos referência em gravuras antigas, vitrais e pedra talhada, e levamos esse
        vocabulário para a pele. Atendemos uma pessoa por vez, com hora marcada, para que
        cada linha tenha o tempo de que precisa.
      </p>
    </section>
  )
}
