// Copia o e-mail do botão e avisa na tela e no leitor de tela
export default function iniciarCopiarEmail() {
  const botao = document.getElementById('copiar-email')
  const aviso = document.getElementById('aviso-email')
  if (!botao || !aviso) return

  const { email } = botao.dataset
  const textoOriginal = botao.textContent
  let espera

  botao.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Sem acesso à área de transferência, abre o programa de e-mail
      window.location.href = `mailto:${email}`
      return
    }

    botao.textContent = 'E-mail copiado'
    aviso.textContent = `E-mail copiado: ${email}`
    clearTimeout(espera)
    espera = setTimeout(() => {
      botao.textContent = textoOriginal
      aviso.textContent = ''
    }, 2500)
  })
}
