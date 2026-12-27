// Quanto cada camada do avatar anda: [com o mouse, com a rolagem]
const PROFUNDIDADE = {
  fundo: [-8, 0.12],
  corpo: [6, 0.03],
  rosto: [9, 0],
  'selo-ts': [26, -0.22],
  'selo-react': [18, -0.12],
  'selo-figma': [34, -0.3]
}

// Move as camadas do avatar em velocidades diferentes, com o mouse e a rolagem
export default function iniciarAvatar() {
  const hero = document.querySelector('.hero')
  const camadas = [...document.querySelectorAll('.avatar .camada')]
  if (!hero) return

  const alvo = { x: 0, y: 0, rolagem: window.scrollY }
  const atual = { ...alvo }
  let quadro = 0

  function desenhar() {
    const { x, y, rolagem } = atual

    if (rolagem > hero.offsetHeight + 200) return

    camadas.forEach(camada => {
      const [mouse, rolar] = PROFUNDIDADE[camada.dataset.prof]
      const dy = y * mouse * 0.7 + rolagem * rolar
      camada.style.transform = `translate(${x * mouse}px, ${dy}px)`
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

  if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', evento => {
      alvo.x = (evento.clientX / window.innerWidth) * 2 - 1
      alvo.y = (evento.clientY / window.innerHeight) * 2 - 1
      animar()
    }, { passive: true })
  }

  desenhar()
}
