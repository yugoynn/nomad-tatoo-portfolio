import { steps } from '../data/content.js'
import { Divider, Star } from './Ornaments.jsx'

export default function Process() {
  return (
    <section className="process" id="processo" aria-labelledby="processo-t">
      <Divider id="processo-t">Como trabalhamos</Divider>
      <div className="cards">
        {steps.map((s) => (
          <article className="card" key={s.title}>
            <div className="card-photo">
              <Star className="gem" />
              <div className="card-frame">
                <img className="duo" src={s.img} alt={s.alt} loading="lazy" />
              </div>
              <Star className="gem end" />
            </div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
