const tarotDeck = [
    { id: "tower", name: "The Tower", label: "XVI", file: "assets/tower.avif", meaning: "Sudden change, upheaval, and revelation." },
    { id: "wheel", name: "The Wheel", label: "X", file: "assets/wheel.webp", meaning: "Destiny, turning points, and cycles." },
    { id: "fool", name: "The Fool", label: "0", file: "assets/fool.jpg", meaning: "New beginnings and leaps of faith." },
    { id: "hermit", name: "The Hermit", label: "IX", file: "assets/hermit.jpg", meaning: "Introspection and inner guidance." },
    {id : "Moon", name: "The Moon", label: "XVIII", file: "assets/moon.jpeg", meaning: "The Moon tarot card signifies illusion, fear, anxiety, and the subconscious, urging you to trust your intuition when facing uncertainty or hidden truths."},
    { id: "sun", name: "The Sun", label: "XIX", file: "assets/sun.webp", meaning: "Success, radiance, and abundance." }
];

const container = document.getElementById('cards-container');
const meaningDisplay = document.getElementById('meaning-display');
const cardTitleEl = document.getElementById('card-title');
const cardDescEl = document.getElementById('card-description');
const resetBtn = document.getElementById('reset-btn');

let activeCardElement = null;

function shuffle(array) {
  let currentIndex = array.length;

  while (currentIndex != 0) {
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array; 
}

function SelectRandom(arr, count){
    array = shuffle(arr);
    return array.slice(0, count);
}
const shuffled_deck = SelectRandom(tarotDeck,3);

shuffled_deck.forEach((cardData) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    
    cardEl.innerHTML = `
        <div class="card-inner">
            <div class="card-face card-back"></div>
            <div class="card-face card-front">
                <h3>${cardData.name}</h3>
                <img src="${cardData.file}" alt="${cardData.name}">
                <p>${cardData.label}</p>
            </div>
        </div>
    `;

    cardEl.addEventListener('click', () => {
        if (activeCardElement) return;
        cardEl.classList.add('flipped');
        activeCardElement = cardEl;
        cardTitleEl.innerText = cardData.name;
        cardDescEl.innerText = cardData.meaning;
        meaningDisplay.style.display = 'block';
        meaningDisplay.scrollIntoView({ behavior: 'smooth' });
    });

    container.appendChild(cardEl);
});

resetBtn.addEventListener('click', () => {
    if (activeCardElement) {
        activeCardElement.classList.remove('flipped');
        activeCardElement = null;
    }
    meaningDisplay.style.display = 'none';
});