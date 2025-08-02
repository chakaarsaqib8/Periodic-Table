
  setTimeout(() => {
    const elements = document.querySelectorAll('#grid');
    elements.forEach(el => {
      el.classList.add('grid');

      // Optional: add random delay to make it more organic
      el.style.animationDelay = `${Math.random() * 2}s`;
    });
  }, 4000);

