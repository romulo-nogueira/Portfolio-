const themeStorageKey = 'portfolio-tema'
const raiz = document.documentElement

function atualizarBotao(botao) {
  const escuro = raiz.classList.contains('dark-theme')
  botao.setAttribute(
    'aria-label',
    escuro ? 'Mudar para tema claro' : 'Mudar para tema escuro'
  )
}

// O tema inicial é aplicado no <head>; aqui só tratamos a troca
function initThemeToggle() {
  const botao = document.getElementById('theme-toggle')
  if (!botao) {
    return
  }

  atualizarBotao(botao)

  botao.addEventListener('click', () => {
    const escuro = raiz.classList.toggle('dark-theme')
    raiz.classList.toggle('light-theme', !escuro)
    atualizarBotao(botao)
    try {
      localStorage.setItem(themeStorageKey, escuro ? 'dark' : 'light')
    } catch (erro) {
      // Sem armazenamento, a escolha vale só nesta visita
    }
  })
}

export default initThemeToggle
