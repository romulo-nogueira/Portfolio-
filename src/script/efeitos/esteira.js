// Repete a lista para o ciclo não mostrar espaço vazio, mesmo em telas largas
export default function iniciarEsteira() {
  const faixa = document.querySelector('.tecnologias')
  const lista = faixa?.querySelector('ul')
  if (!lista) return

  for (let i = 0; i < 2; i++) {
    const copia = lista.cloneNode(true)
    copia.setAttribute('aria-hidden', 'true')
    faixa.append(copia)
  }
}
