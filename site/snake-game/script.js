const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const bouton = document.getElementById("btn");
const overlay = document.getElementById("overlay");

// Écouter le clic sur Start
bouton.addEventListener("click", function () {
  console.log("Le bouton Start fonctionne !");
  overlay.hidden = true;
});
