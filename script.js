const max = document.getElementById("max-icon");
const min = document.getElementById("min-icon");
const game = document.getElementById("game-container");
const background = document.getElementById("body");

max.addEventListener("click", () => {
  if (game.requestFullscreen) {
    game.requestFullscreen();
  } else {
    // iOS
    game.classList.add("ios-fullscreen");
    max.style.display = "none";
    min.style.display = "inline";
    background.style.color = "black";
  }
});

min.addEventListener("click", () => {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else {
    // iOS
    game.classList.remove("ios-fullscreen");
    max.style.display = "inline";
    min.style.display = "none";
    background.style.color = "white";
  }
});

document.addEventListener("fullscreenchange", () => {
  if (document.fullscreenElement) {
    max.style.display = "none";
    min.style.display = "inline";
  } else {
    max.style.display = "inline";
    min.style.display = "none";
  }
});
