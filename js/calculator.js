// calculator.js – Budget Estimator logic

document.addEventListener('DOMContentLoaded', () => {
  const eventType = document.getElementById('eventType');
  const guestsInput = document.getElementById('guests');
  const decoration = document.getElementById('decoration');
  const photography = document.getElementById('photography');
  const catering = document.getElementById('catering');
  const music = document.getElementById('music');
  const display = document.getElementById('estimateDisplay');

  if (!eventType || !display) return; // not on estimator page

  const basePrices = {
    wedding: 100000,
    birthday: 50000,
    corporate: 80000,
    school: 40000,
    concert: 150000
  };
  const guestFactor = 500; // cost per additional guest beyond 50
  const decorationMultiplier = { basic: 1, premium: 1.5, luxury: 2.5 };
  const photographyAdd = { basic: 0, full: 30000, cinematic: 80000 };
  const cateringAdd = { coord: 0, standard: 20000, gourmet: 60000 };
  const musicAdd = { none: 0, dj: 15000, band: 40000, artist: 100000 };

  function updateEstimate() {
    const type = eventType.value;
    let guests = parseInt(guestsInput.value) || 50;
    const deco = decoration.value;
    const photo = photography.value;
    const cat = catering.value;
    const mus = music.value;

    let total = basePrices[type] || 100000;
    total *= decorationMultiplier[deco] || 1;
    if (guests > 50) {
      total += (guests - 50) * guestFactor;
    }
    total += photographyAdd[photo] || 0;
    total += cateringAdd[cat] || 0;
    total += musicAdd[mus] || 0;

    display.textContent = '₹' + total.toLocaleString('en-IN');
  }

  [eventType, guestsInput, decoration, photography, catering, music].forEach(el => {
    el.addEventListener('change', updateEstimate);
    el.addEventListener('input', updateEstimate);
  });

  updateEstimate();
});