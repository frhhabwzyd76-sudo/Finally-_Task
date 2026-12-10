function sayHello() {
  document.getElementById("welcome-msg").textContent = "أهلاً بيك في صفحتي! نورت الصفحة ❤️";
}

function changeColor() {
  let colors = ["#f0f4f8", "#ffe8e8", "#e8ffe8", "#fff8d6"];
  let random = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[random];
}

function toggleSection() {
  let section = document.getElementById("more-section");
  if (section.style.display === "none") {
    section.style.display = "block";
  } else {
    section.style.display = "none";
  }
}
