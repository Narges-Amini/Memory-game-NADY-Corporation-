const API_URL = "https://memory-game-nady-corporation.onrender.com/api/cards";

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
  }
  return array;
}

async function initGame() {
  const grid = document.getElementById("card-grid");
  grid.textContent = "Loading cards...";

  try {
    const response = await fetch(API_URL);
    const cards = await response.json();
    const deck = [...cards, ...cards];
    const shuffledDeck = shuffle(deck);

    console.log("Shuffled 16 cards:", shuffledDeck);
    renderGrid(shuffledDeck);
  } catch (error) {
    console.error(error);
    grid.textContent = "Could not load cards. Please refresh.";
  }
}

initGame();

function renderGrid(cardsList) {
  const count_of_attempts = document.getElementById("count-of-attempts");
  const attempts_scale_inside_line = document.getElementById(
    "attempts-scale-inside-line",
  );
  let count = 0;
  count_of_attempts.textContent = "0/20";
  attempts_scale_inside_line.style.width = "0%";
  const grid = document.getElementById("card-grid");
  grid.innerHTML = "";
  for (const card of cardsList) {
    const cardEl = document.createElement("div");
    cardEl.classList.add("card");
    cardEl.dataset.name = card.name;

    const cardBack = document.createElement("div");
    cardBack.classList.add("card-back");

    const animalImg = document.createElement("img");
    animalImg.src = card.image_url.replace(
      "images/",
      "animalMemoryGameAssets/",
    );
    animalImg.alt = card.name;

    cardBack.appendChild(animalImg);
    cardEl.appendChild(cardBack);

    const cardFront = document.createElement("div");
    cardFront.classList.add("card-front");

    const logoImg = document.createElement("img");
    logoImg.src = "logo/NADY-logo.svg";
    logoImg.alt = "Card Back";
    logoImg.classList.add("NADY-logo");
    cardFront.appendChild(logoImg);
    cardEl.appendChild(cardFront);

    cardEl.addEventListener("click", () => {
      if (count >= 20) return;
      cardEl.classList.toggle("flipped");
      count += 1;
      attempts_scale_inside_line.style.width = `${count * 5}%`;

      count_of_attempts.innerHTML = `${count}/20`;
      if (count === 20) {
        const loseTitle = document.createElement("p");
        loseTitle.classList.add("loseTitle");
        loseTitle.innerHTML = "Out of attempts!";
        const loseTitleDiv = document.createElement("div");
        loseTitleDiv.classList.add("loseTitleDiv");
        loseTitleDiv.appendChild(loseTitle);
        grid.appendChild(loseTitleDiv);
      }
    });
    grid.appendChild(cardEl);
  }
}

document.getElementById("restart-button").addEventListener("click", initGame);
