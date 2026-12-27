// Preenche o trilho de "Como eu trabalho" até a linha de leitura
const LINHA_DE_LEITURA = 0.6 // fração da altura da tela

export default function iniciarTrilho() {
  const trilho = document.querySelector('.etapas')
  if (!trilho) return

  const etapas = [...trilho.querySelectorAll('.etapa')]
  let quadro = 0

  function desenhar() {
    quadro = 0
    const { top, height } = trilho.getBoundingClientRect()
    const linha = window.innerHeight * LINHA_DE_LEITURA
    const progresso = Math.min(1, Math.max(0, (linha - top) / height))

    trilho.style.setProperty('--progresso', progresso)
    etapas.forEach(etapa => {
      const chegou = progresso > 0 && etapa.offsetTop <= progresso * height
      etapa.classList.toggle('alcancada', chegou)
    })
  }

  function agendar() {
    if (!quadro) quadro = requestAnimationFrame(desenhar)
  }

  window.addEventListener('scroll', agendar, { passive: true })
  window.addEventListener('resize', agendar)
  desenhar()
}
