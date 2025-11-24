let body = document.body;
let btn = document.getElementById("toggleBtn");

btn.addEventListener("click", function() {
  body.classList.toggle("dark-mode");
});