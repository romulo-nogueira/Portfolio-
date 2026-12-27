function initAvatarFollowCursor() {
  const avatarBox = document.querySelector('.hero-avatar')
  const avatarImage = avatarBox?.querySelector('img')

  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!avatarBox || !avatarImage || reduzirMovimento) {
    return
  }

  const maxRotation = 4
  const maxTranslate = 4

  avatarBox.addEventListener('mousemove', event => {
    const rect = avatarBox.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const percentX = (x / rect.width) * 2 - 1
    const percentY = (y / rect.height) * 2 - 1

    const rotateY = percentX * maxRotation
    const rotateX = -percentY * maxRotation
    const translateX = percentX * maxTranslate
    const translateY = percentY * maxTranslate * 0.75

    avatarImage.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  })

  avatarBox.addEventListener('mouseleave', () => {
    avatarImage.style.transform =
      'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)'
  })
}

export default initAvatarFollowCursor