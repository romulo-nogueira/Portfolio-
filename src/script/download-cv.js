// Função para download do CV
function initDownloadCV() {
  const downloadBtn = document.getElementById('download-cv')

  if (downloadBtn) {
    downloadBtn.addEventListener('click', function (e) {
      e.preventDefault()

      const resumePath = 'src/assets/curriculo.pdf'

      fetch(resumePath)
        .then(response => {
          if (response.ok) {
            const link = document.createElement('a')
            link.href = resumePath
            link.download = 'Romulo_Nogueira_CV.pdf'
            link.style.display = 'none'

            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
          } else {
            alert(
              'Currículo ainda não foi adicionado. Por favor, coloque seu CV em PDF na pasta src/assets/ com o nome "curriculo.pdf".'
            )
          }
        })
        .catch(error => {
          console.error('Erro ao tentar baixar o CV:', error)
          alert('Erro ao tentar baixar o CV. Verifique se o arquivo existe.')
        })
    })
  }
}

export default initDownloadCV