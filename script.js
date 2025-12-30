// Floating hearts
const hearts = document.querySelector(".hearts");
if (hearts) {
  setInterval(() => {
    const h = document.createElement("span");
    h.innerText = "❤️";
    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDuration = 5 + Math.random() * 5 + "s";
    hearts.appendChild(h);
    setTimeout(() => h.remove(), 8000);
  }, 400);
}

// Letter popup
function openLetter() {
  document.getElementById("letterModal").style.display = "block";
}
function closeLetter() {
  document.getElementById("letterModal").style.display = "none";
}
