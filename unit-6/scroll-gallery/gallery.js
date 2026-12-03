const gallery = document.getElementById('gallery');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function scrollGallery(direction) {
  const card = gallery.querySelector('.card');
  if (!card) return;

  const scrollAmount = card.offsetWidth + 16;
  const behavior = reducedMotionQuery.matches ? 'instant' : 'smooth';

  gallery.scrollBy({
    left: direction * scrollAmount,
    behavior: behavior,
  });
}

prevBtn.addEventListener('click', () => scrollGallery(-1));
nextBtn.addEventListener('click', () => scrollGallery(1));