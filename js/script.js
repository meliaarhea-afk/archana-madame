const ring = document.querySelector('.ring');

if (ring) {
  const cards = ring.querySelectorAll('figure');
  let current = 0;

  function show() {
    const front = ((current % 5) + 5) % 5;
    ring.style.setProperty('--turn', current * -72 + 'deg');
    cards.forEach((card, i) => card.classList.toggle('active', i === front));
    document.getElementById('title').textContent = cards[front].dataset.title;
    document.getElementById('text').textContent = cards[front].dataset.text;
  }

  document.getElementById('next').onclick = () => { current++; show(); };
  document.getElementById('prev').onclick = () => { current--; show(); };

  cards.forEach((card, i) => card.onclick = () => {
    let step = (i - current % 5 + 10) % 5;
    if (step > 2) step -= 5;
    current += step;
    show();
  });

  show();
}