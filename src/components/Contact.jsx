import { otherRequests, styles, whatsappUrl } from '../data/content.js'
import { Star } from './Ornaments.jsx'

function send(e) {
  e.preventDefault()
  const f = new FormData(e.currentTarget)
  const text = [
    `Olá! Meu nome é ${f.get('nome')}.`,
    `Serviço: ${f.get('servico')}`,
    `Região do corpo: ${f.get('regiao')}`,
    `Ideia: ${f.get('ideia')}`,
  ].join('\n')

  window.open(whatsappUrl(text), '_blank', 'noopener')
}

export default function Contact({ service, onService }) {
  return (
    <section className="contact" id="contato" aria-labelledby="contato-t">
      <div className="contact-grid">
        <div className="contact-copy">
          <Star />
          <h2 className="title big" id="contato-t">Conte a sua ideia</h2>
          <p className="body">
            Preencha o pedido e ele abre pronto para envio no seu WhatsApp.
            Se tiver referências, mande as imagens na mesma conversa.
          </p>
        </div>

        <form onSubmit={send}>
          <label className="wide">
            Nome
            <input name="nome" autoComplete="name" required />
          </label>
          <label>
            Serviço
            <select name="servico" required value={service} onChange={(e) => onService(e.target.value)}>
              <option value="" disabled>Escolha um serviço</option>
              {[...styles.map((s) => s.name), ...otherRequests].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label>
            Região do corpo
            <input name="regiao" required />
          </label>
          <label className="wide">
            Ideia
            <textarea name="ideia" rows="4" required />
          </label>
          <button className="btn" type="submit">Enviar pedido</button>
        </form>
      </div>
    </section>
  )
}
