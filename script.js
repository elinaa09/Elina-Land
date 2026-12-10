const btn = document.getElementById("enterBtn");
const clickSound = document.getElementById("clickSound");

const messages = [
  "I said DON'T ",
  "Okay... are you sure?",
  "Fine, fine. Come in! "
];

let clicks = 0;

btn.addEventListener("click", function () {
     clickSound.play();

     if (clicks < messages.length) {
        btn.textContent = messages[clicks];
        clicks++;
     } else {
         window.location.href = "intro/intro.html";
         }
});