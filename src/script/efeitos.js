// Quanto cada camada do avatar anda: [com o mouse, com a rolagem]
const PROFUNDIDADE = {
  fundo: [-8, 0.12],
  corpo: [6, 0.03],
  rosto: [9, 0],
  'selo-ts': [26, -0.22],
  'selo-react': [18, -0.12],
  'selo-figma': [34, -0.3]
}

function initParalaxe() {
  const hero = document.querySelector('.hero')
  const texto = document.querySelector('.hero-text')
  const camadas = [...document.querySelectorAll('.avatar .camada')]
  const trilho = document.querySelector('.etapas')
  const etapas = [...document.querySelectorAll('.etapa')]
  const nome = document.querySelector('.footer-nome')
  const letras = nome?.querySelector('span')
  if (!hero || !texto || !trilho || !letras) return

  const telaLarga = window.matchMedia('(min-width: 761px)')
  const alvo = { x: 0, y: 0, rolagem: window.scrollY }
  const atual = { ...alvo }
  let quadro = 0

  function desenhar() {
    const { x, y, rolagem } = atual

    if (rolagem < hero.offsetHeight + 200) {
      camadas.forEach(camada => {
        const [mouse, rolar] = PROFUNDIDADE[camada.dataset.prof]
        const dy = y * mouse * 0.7 + rolagem * rolar
        camada.style.transform = `translate(${x * mouse}px, ${dy}px)`
      })
      texto.style.transform = telaLarga.matches ? `translateY(${rolagem * 0.1}px)` : ''
      texto.style.opacity = telaLarga.matches ? Math.max(0, 1 - rolagem / 620) : ''
    }

    // O nome no rodapé sobe até o lugar nos últimos pixels da página
    const falta = nome.getBoundingClientRect().bottom - window.innerHeight
    const descida = Math.min(1, Math.max(0, falta / 420))
    letras.style.transform = `translateY(${descida * 90}%)`

    // Preenche o trilho até a linha de leitura, a 60% da altura da tela
    const linha = window.innerHeight * 0.6
    const area = trilho.getBoundingClientRect()
    const progresso = Math.min(1, Math.max(0, (linha - area.top) / area.height))
    trilho.style.setProperty('--progresso', progresso)
    etapas.forEach(etapa => {
      const chegou = etapa.offsetTop <= progresso * area.height && progresso > 0
      etapa.classList.toggle('alcancada', chegou)
    })
  }

  function passo() {
    let parado = true
    for (const eixo in alvo) {
      const falta = alvo[eixo] - atual[eixo]
      if (Math.abs(falta) > 0.002) {
        atual[eixo] += falta * 0.12
        parado = false
      } else {
        atual[eixo] = alvo[eixo]
      }
    }
    desenhar()
    quadro = parado ? 0 : requestAnimationFrame(passo)
  }

  function animar() {
    if (!quadro) quadro = requestAnimationFrame(passo)
  }

  window.addEventListener('scroll', () => {
    alvo.rolagem = window.scrollY
    animar()
  }, { passive: true })

  window.addEventListener('resize', animar)

  if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', evento => {
      alvo.x = (evento.clientX / window.innerWidth) * 2 - 1
      alvo.y = (evento.clientY / window.innerHeight) * 2 - 1
      animar()
    }, { passive: true })
  }

  desenhar()
}

// Repete a lista para o ciclo não mostrar espaço vazio, mesmo em telas largas
function initEsteira() {
  const faixa = document.querySelector('.tecnologias')
  const lista = faixa?.querySelector('ul')
  if (!lista) return

  for (let i = 0; i < 2; i++) {
    const copia = lista.cloneNode(true)
    copia.setAttribute('aria-hidden', 'true')
    faixa.append(copia)
  }
}

function initEntradas() {
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return
      entrada.target.classList.add('visivel')
      observador.unobserve(entrada.target)
    })
  }, { rootMargin: '0px 0px -8% 0px' })

  document
    .querySelectorAll('.na-pratica, .footer-chamada')
    .forEach(item => {
      item.classList.add('entrada')
      observador.observe(item)
    })
}

function initLuzNosProjetos() {
  document.querySelectorAll('.projeto').forEach(projeto => {
    projeto.addEventListener('pointermove', evento => {
      const area = projeto.getBoundingClientRect()
      projeto.style.setProperty('--luz-x', `${evento.clientX - area.left}px`)
      projeto.style.setProperty('--luz-y', `${evento.clientY - area.top}px`)
    })
  })
}

export default function initEfeitos() {
  initLuzNosProjetos()

  // Quem pede menos movimento no sistema vê a página parada
  if (!document.documentElement.classList.contains('com-efeitos')) return
  initParalaxe()
  initEsteira()
  initEntradas()
}
