export default function initWhatsapp() {
  const btn = document.getElementById("botao-zap");
  const numero = "5598982759806";
  const url = `https://wa.me/${numero}`;

  // Verifica se o botão existe antes de adicionar o evento
  if (btn) {
    btn.addEventListener("click", () => {
      window.open(url, "_blank");
    });
  } else {
    console.error("Botão do WhatsApp não encontrado!");
  }
}

// Chame a função apenas uma vez para inicializar o listener
document.addEventListener("DOMContentLoaded", initWhatsapp);