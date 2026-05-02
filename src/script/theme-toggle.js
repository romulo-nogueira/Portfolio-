const themeStorageKey = 'portfolio-theme'

function setTheme(theme) {
  document.documentElement.classList.toggle('light-theme', theme === 'light')
  document.documentElement.classList.toggle('dark-theme', theme === 'dark')

  const button = document.getElementById('theme-toggle')
  if (button) {
    button.textContent = theme === 'light' ? '🌙' : '☀️'
    button.setAttribute(
      'aria-label',
      theme === 'light' ? 'Mudar para tema escuro' : 'Mudar para tema claro'
    )
  }

  localStorage.setItem(themeStorageKey, theme)
}

function initThemeToggle() {
  const toggleButton = document.getElementById('theme-toggle')
  if (!toggleButton) {
    return
  }

  const savedTheme = localStorage.getItem(themeStorageKey)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light')

  setTheme(initialTheme)

  toggleButton.addEventListener('click', () => {
    const currentTheme = document.documentElement.classList.contains('light-theme')
      ? 'light'
      : 'dark'
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
  })
}

export default initThemeToggle
