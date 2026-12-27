
const gameWindow = document.getElementById("game-window");
const gameButtons = document.querySelectorAll(".game-button");

const games = {
  turtle: {
    title: "STF Rescue Clinic",
    url: "https://ammmbs.github.io/stf-rescue-clinic/"
  },

  "egg-venture": {
    title: "Sea Turtle Egg Venture",
    url: "https://ammmbs.github.io/Sea-turtle-egg-venture/"
  },

  game3: {
    title: "Game 3"
  },

  game4: {
    title: "Game 4"
  }
};

function selectGame(button) {
  if (!gameWindow) return;

  gameButtons.forEach((item) => {
    item.classList.remove("active");
  });

  button.classList.add("active");

  const game = games[button.dataset.game];

  if (!game) return;

  if (game.url) {
    gameWindow.innerHTML = `
      <iframe
        src="${game.url}"
        title="${game.title}"
        allowfullscreen>
      </iframe>
    `;
    return;
  }

  gameWindow.innerHTML = `
    <div class="game-placeholder">
      <h2>${game.title}</h2>
      <p>Your next game will go here.</p>
    </div>
  `;
}

gameButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectGame(button);
  });
});
