const backButton = document.getElementById("back");

if (history.length <= 1) {
  backButton.hidden = true;
} else {
  backButton.addEventListener("click", () => history.back());
}
