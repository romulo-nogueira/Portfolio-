// Revela os blocos quando entram na tela
export default function iniciarEntradas() {
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return
      entrada.target.classList.add('visivel')
      observador.unobserve(entrada.target)
    })
  }, { rootMargin: '0px 0px -8% 0px' })

  document
    .querySelectorAll('.na-pratica, .footer-chamada, .footer-contatos')
    .forEach(item => {
      item.classList.add('entrada')
      observador.observe(item)
    })
}
