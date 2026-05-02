function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle')
  const header = document.querySelector('.header-container')
  const navLinks = document.querySelectorAll('.header-navegacao a')

  if (!toggle || !header) {
    return
  }

  toggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('menu-open')
    toggle.setAttribute('aria-expanded', String(isOpen))
  })

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      header.classList.remove('menu-open')
      toggle.setAttribute('aria-expanded', 'false')
    })
  })
}

export default initMobileMenu