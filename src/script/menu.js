// Abre e fecha o menu do celular
export default function iniciarMenu() {
  const cabecalho = document.querySelector('.header-container')
  const botao = cabecalho?.querySelector('.mobile-menu-toggle')
  if (!botao) return

  function alternar(aberto) {
    cabecalho.classList.toggle('menu-open', aberto)
    botao.setAttribute('aria-expanded', String(aberto))
  }

  botao.addEventListener('click', () => {
    alternar(!cabecalho.classList.contains('menu-open'))
  })

  cabecalho.querySelectorAll('.header-navegacao li a').forEach(link => {
    link.addEventListener('click', () => alternar(false))
  })
}
