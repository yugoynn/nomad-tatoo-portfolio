import { formatPhone, images, studio, whatsappUrl } from '../data/content.js'
import { Star } from './Ornaments.jsx'

const LINKS = [
  ['O estúdio', '#estudio'],
  ['Processo', '#processo'],
  ['Portfólio', '#portfolio'],
  ['Serviços', '#servicos'],
  ['Agendar sessão', '#contato'],
]

export default function Footer() {
  const wa = whatsappUrl('Olá! Vi o site e quero agendar uma sessão.')

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="footer-name">{studio.name}</p>
          <p>Estúdio de tatuagem autoral. Atendimento individual, com hora marcada.</p>
          <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
        </div>

        <div>
          <h2>Contato</h2>
          <ul>
            <li><a href={wa} target="_blank" rel="noopener noreferrer">{formatPhone(studio.whatsapp)}</a></li>
            <li><a href={`mailto:${studio.email}`}>{studio.email}</a></li>
            <li>
              {studio.instagramUrl ? (
                <a href={studio.instagramUrl} target="_blank" rel="noopener noreferrer">{studio.instagram}</a>
              ) : (
                <span>{studio.instagram}</span>
              )}
            </li>
          </ul>
        </div>

        <div>
          <h2>Estúdio</h2>
          <ul>
            {[...studio.address, ...studio.hours].map((line) => <li key={line}><span>{line}</span></li>)}
          </ul>
        </div>

        <nav aria-label="Rodapé">
          <h2>Navegação</h2>
          <ul>
            {LINKS.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </nav>
      </div>

      <div className="footer-end">
        <p>© {new Date().getFullYear()} {studio.name}. Todos os direitos reservados.</p>
        <Star />
        <p>{studio.notice}</p>
      </div>

      {images.studioCredit && (
        <p className="footer-credit">
          Foto do estúdio: <a href={images.studioCredit.url} target="_blank" rel="noopener noreferrer">{images.studioCredit.author}</a>,{' '}
          <a href={images.studioCredit.licenseUrl} target="_blank" rel="noopener noreferrer">{images.studioCredit.license}</a>, recortada e recolorida.
        </p>
      )}
    </footer>
  )
}
