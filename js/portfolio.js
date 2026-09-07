document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards   = document.querySelectorAll('#portfolioGrid .portfolio-card');
  const empty   = document.getElementById('portfolioEmpty');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.dataset.filter;
      let visibleCount = 0;

      cards.forEach(card => {
        const tags = card.dataset.tags.split(' ');
        const show = filter === 'todos' || tags.includes(filter);
        card.hidden = !show;
        if (show) visibleCount++;
      });

      if (empty) empty.hidden = visibleCount > 0;
    });
  });
});
