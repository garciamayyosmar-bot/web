// Efecto de bienvenida al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.juego-card');
    cards.forEach((card, index) => {
      card.style.opacity = 0;
      setTimeout(() => {
        card.style.transition = 'opacity 0.8s ease-in-out';
        card.style.opacity = 1;
      }, index * 200);
    });
  });
  