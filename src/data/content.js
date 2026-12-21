// Todo o conteúdo do site fica aqui: troque textos, contatos e fotos neste arquivo.

// ATENÇÃO: tudo neste bloco é provisório. Troque antes de publicar.
export const studio = {
  name: 'nomad',
  whatsapp: '5500000000000', // 55 + DDD + número, só dígitos. Usado no rodapé e no formulário
  email: 'contato@nomad.example',
  instagram: '@seuperfil',
  instagramUrl: '', // ex.: 'https://instagram.com/seuperfil'. Vazio = aparece sem link
  address: ['Rua Exemplo, 000', 'Bairro, Cidade - UF'],
  hours: ['Terça a sexta, 11h às 19h', 'Sábado, 10h às 17h'],
  notice: 'Atendimento para maiores de 18 anos, com documento.',
}

export const whatsappUrl = (text) =>
  `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`

// 5511999999999 vira (11) 99999-9999
export const formatPhone = (n) => n.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3')

// As fotos ficam em public/fotos. Para trocar, coloque o arquivo lá e mude o nome.
const foto = (nome) => `/fotos/${nome}.webp`

export const images = {
  // Capa: foto ampliada e com o fundo estendido (versões para computador e celular)
  hero: '/fotos/capa-2880.webp',
  heroSet: '/fotos/capa-1440.webp 1440w, /fotos/capa-2880.webp 2880w',
  heroMobile: '/fotos/capa-celular.webp',
  // Foto do arco em "Sobre o estúdio"
  arch: '/fotos/estudio.webp',
  // A licença desta foto exige o crédito, que aparece no rodapé. Ao trocar a foto, apague esta linha.
  archCredit: {
    author: 'Jake Cvnningham',
    url: 'https://commons.wikimedia.org/wiki/File:Zoe_in_Tattoo_Parlor_Magazine_Street_New_Orleans.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
}

export const steps = [
  {
    title: 'Conversa',
    text: 'Você conta a ideia, o lugar do corpo e o tamanho que imagina.',
    img: foto('passaro-aquarela'),
    alt: 'Pássaro em tinta diluída no ombro de uma pessoa',
  },
  {
    title: 'Desenho',
    text: 'A arte é feita à mão, do zero, seguindo a anatomia de quem vai usar.',
    img: foto('mascara-desenho'),
    alt: 'Tatuagem de máscara ao lado do desenho original em papel',
  },
  {
    title: 'Sessão',
    text: 'Material descartável, tempo sem pressa e orientação para a cicatrização.',
    img: 'https://cdn.stocksnap.io/img-thumbs/960w/TDLHEX7SWH.jpg', // StockSnap, CC0
    alt: 'Tatuador de luvas trabalhando no braço de um cliente',
  },
]

// style = um dos nomes da lista styles, abaixo (é o que o filtro usa)
// ratio = largura / altura do quadro; pos = parte da foto que fica visível
export const works = [
  { src: foto('braco-marmorizado'), style: 'Blackwork', ratio: 0.69, alt: 'Braço e mão cobertos por ondas pretas marmorizadas' },
  { src: foto('caveira-vitral'), style: 'Ornamental', ratio: 0.8, alt: 'Caveira com arcos góticos no antebraço' },
  { src: foto('costas-dragao'), style: 'Fine line', ratio: 0.75, alt: 'Costas com criatura em linhas finas pretas e vermelhas' },
  { src: foto('peito-asas'), style: 'Ornamental', ratio: 0.66, pos: '50% 20%', alt: 'Peito e pescoço com asas simétricas' },
  { src: foto('braco-fluido'), style: 'Blackwork', ratio: 0.75, alt: 'Mão e braço fechados em formas fluidas pretas' },
  { src: foto('anjo-rosacea'), style: 'Ornamental', ratio: 0.62, alt: 'Anjo diante de uma rosácea gótica no antebraço' },
  { src: foto('espinha-espinhos'), style: 'Fine line', ratio: 0.79, alt: 'Coluna de espinhos no alto das costas' },
  { src: foto('ombro-olhos'), style: 'Blackwork', ratio: 0.66, alt: 'Ombro e peito com olhos entre formas líquidas' },
  { src: foto('caveira-rosacea'), style: 'Ornamental', ratio: 0.75, alt: 'Caveira sob uma rosácea gótica na coxa' },
  { src: foto('mao-estrela'), style: 'Blackwork', ratio: 0.72, pos: '50% 62%', alt: 'Mão com estrela e chamas em preto sólido' },
  { src: foto('cristo-espinhos'), style: 'Ornamental', ratio: 0.86, alt: 'Cristo com coroa de espinhos no braço' },
  { src: foto('centopeia'), style: 'Fine line', ratio: 0.75, alt: 'Centopeia do peito ao ombro' },
  { src: foto('peito-marmore'), style: 'Blackwork', ratio: 1.03, alt: 'Peito, ombro e pescoço cobertos por mármore preto' },
  { src: foto('rosto-halo'), style: 'Ornamental', ratio: 0.75, alt: 'Rosto com halo e água-viva na coxa' },
  { src: foto('mascara-desenho'), style: 'Fine line', ratio: 0.75, alt: 'Máscara no antebraço ao lado do desenho original' },
  { src: foto('tres-olhares'), style: 'Blackwork', ratio: 0.75, alt: 'Três olhares em preto sólido no braço' },
  { src: foto('caveira-coluna'), style: 'Blackwork', ratio: 0.64, alt: 'Caveira e coluna vertebral na perna' },
  { src: foto('passaro-aquarela'), style: 'Fine line', ratio: 0.71, alt: 'Pássaro em tinta diluída no ombro' },
  { src: foto('estatua-caligrafia'), style: 'Ornamental', ratio: 0.68, alt: 'Estátua com halo de caligrafia no antebraço' },
  { src: foto('braco-circulo'), style: 'Blackwork', ratio: 0.62, pos: '50% 50%', alt: 'Braço com círculo vazado entre linhas fluidas' },
  { src: foto('lobo-sol'), style: 'Fine line', ratio: 0.62, pos: '50% 40%', alt: 'Lobo diante de um sol no antebraço' },
  { src: foto('estatua-quebrada'), style: 'Ornamental', ratio: 0.68, pos: '50% 55%', alt: 'Rosto de estátua grega rachada no braço' },
  { src: foto('maos-sombra'), style: 'Blackwork', ratio: 0.67, alt: 'Mãos saindo da sombra no antebraço' },
  { src: foto('retrato-lampiao'), style: 'Blackwork', ratio: 0.62, pos: '50% 35%', alt: 'Retrato e lampião no antebraço' },
]

// As três opções de "O que fazemos". Clicar em uma filtra as fotos com o mesmo style.
export const styles = [
  {
    name: 'Blackwork',
    where: 'Costas, peito, braço fechado',
  },
  {
    name: 'Ornamental',
    where: 'Mãos, antebraço, esterno',
  },
  {
    name: 'Fine line',
    where: 'Ombro, braço, costela',
  },
]

// Outras opções que aparecem só no formulário
export const otherRequests = ['Cobertura ou restauro', 'Ainda não sei']
