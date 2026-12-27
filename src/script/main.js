import iniciarMenu from './menu.js'
import iniciarCopiarEmail from './copiar-email.js'
import iniciarLuzDoMouse from './efeitos/luz-do-mouse.js'
import iniciarAvatar from './efeitos/avatar.js'
import iniciarEsteira from './efeitos/esteira.js'
import iniciarTrilho from './efeitos/trilho.js'
import iniciarEntradas from './efeitos/entradas.js'

iniciarMenu()
iniciarCopiarEmail()
iniciarLuzDoMouse()

// A classe é definida no <head> e falta para quem pede menos movimento no sistema
if (document.documentElement.classList.contains('com-efeitos')) {
  iniciarAvatar()
  iniciarEsteira()
  iniciarTrilho()
  iniciarEntradas()
}
