function initButtonSwapHover() {
  const btnPrimary = document.querySelector('.btn-primary')
  const btnSecondary = document.querySelector('.btn-secondary')

  if (!btnPrimary || !btnSecondary) {
    return
  }

  function applySwap() {
    btnPrimary.classList.add('swap-style')
    btnSecondary.classList.add('swap-style')
  }

  function removeSwap() {
    btnPrimary.classList.remove('swap-style')
    btnSecondary.classList.remove('swap-style')
  }

  btnPrimary.addEventListener('mouseenter', applySwap)
  btnPrimary.addEventListener('mouseleave', removeSwap)
  btnSecondary.addEventListener('mouseenter', applySwap)
  btnSecondary.addEventListener('mouseleave', removeSwap)
}

export default initButtonSwapHover