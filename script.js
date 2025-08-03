
document.querySelectorAll('.artist-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.background = 'linear-gradient(145deg, #fff5f5, #fef2f2)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.background = 'linear-gradient(145deg, #fff, #f1f5f9)';
  });
});


document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.artist-card, .festival-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
});
