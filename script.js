// ================= ELEMENTS =================
const wordElement = document.getElementById("word");
const wrongLettersElement = document.getElementById("wrong-letters");
const playAgainButton = document.getElementById("play-button");
const popup = document.getElementById("popup-container");
const notification = document.getElementById("notification-container");
const finalMessage = document.getElementById("final-message");
const finalMessageRevealWord = document.getElementById("final-message-reveal-word");
const figureParts = document.querySelectorAll(".figure-part");
const categorySelect = document.getElementById("category");

// ================= WORD BANK =================
const wordBank = {
  animals: [
    "tiger", "elephant", "giraffe", "kangaroo", "panda", "lion"
  ],
  countries: [
    "canada", "brazil", "germany", "japan", "france", "india"
  ],
  brands: [
    "nike", "adidas", "apple", "samsung", "tesla", "google"
  ],
  tech: [
    "javascript", "python", "algorithm", "database", "server", "react"
  ]
};

// Create "all" category dynamically
wordBank.all = Object.values(wordBank).flat();

// ================= GAME STATE =================
let selectedWord = "";
let playable = true;
const correctLetters = [];
const wrongLetters = [];

// ================= FUNCTIONS =================
function getRandomWord() {
  const category = categorySelect.value;
  const words = wordBank[category];
  selectedWord = words[Math.floor(Math.random() * words.length)];
}

function displayWord() {
  wordElement.innerHTML = `
    ${selectedWord
      .split("")
      .map(
        (letter) => `
        <span class="letter">
          ${correctLetters.includes(letter) ? letter : ""}
        </span>
      `
      )
      .join("")}
  `;

  const innerWord = wordElement.innerText.replace(/\n/g, "");

  if (innerWord === selectedWord) {
    finalMessage.innerText = "🔥 You Won!";
    finalMessageRevealWord.innerText = "";
    popup.style.display = "flex";
    playable = false;
  }
}

function updateWrongLettersElement() {
  wrongLettersElement.innerHTML = `
    ${wrongLetters.length > 0 ? "<p>Wrong Letters</p>" : ""}
    ${wrongLetters.map((letter) => `<span>${letter}</span>`).join("")}
  `;

  figureParts.forEach((part, index) => {
    part.style.display = index < wrongLetters.length ? "block" : "none";
  });

  if (wrongLetters.length === figureParts.length) {
    finalMessage.innerText = "💀 Game Over";
    finalMessageRevealWord.innerText = `The word was: ${selectedWord}`;
    popup.style.display = "flex";
    playable = false;
  }
}

function showNotification() {
  notification.classList.add("show");
  setTimeout(() => {
    notification.classList.remove("show");
  }, 1500);
}

function resetGame() {
  playable = true;
  correctLetters.splice(0);
  wrongLetters.splice(0);
  getRandomWord();
  displayWord();
  updateWrongLettersElement();
  popup.style.display = "none";
}

// ================= EVENT LISTENERS =================
window.addEventListener("keydown", (e) => {
  if (!playable) return;

  const letter = e.key.toLowerCase();

  if (letter >= "a" && letter <= "z") {
    if (selectedWord.includes(letter)) {
      if (!correctLetters.includes(letter)) {
        correctLetters.push(letter);
        displayWord();
      } else {
        showNotification();
      }
    } else {
      if (!wrongLetters.includes(letter)) {
        wrongLetters.push(letter);
        updateWrongLettersElement();
      } else {
        showNotification();
      }
    }
  }
});

playAgainButton.addEventListener("click", resetGame);

categorySelect.addEventListener("change", resetGame);

// ================= INIT =================
getRandomWord();
displayWord();