// Informa ao CSS onde está o mouse dentro de cada painel
export default function iniciarLuzDoMouse() {
  document.querySelectorAll('.painel').forEach(painel => {
    painel.addEventListener('pointermove', evento => {
      const area = painel.getBoundingClientRect()
      painel.style.setProperty('--luz-x', `${evento.clientX - area.left}px`)
      painel.style.setProperty('--luz-y', `${evento.clientY - area.top}px`)
    })
  })
}
