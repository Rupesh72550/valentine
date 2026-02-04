function goNext() {
  document.getElementById("first").style.display = "none";
  document.getElementById("second").style.display = "block";
}

function yesClick() {
  document.getElementById("second").style.display = "none";
  document.getElementById("final").style.display = "block";
}

// NO button moves away
const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 70 + "vw";
  noBtn.style.top = Math.random() * 70 + "vh";
});
