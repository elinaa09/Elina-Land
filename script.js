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




const cat = document.getElementById("cat1");
const catWalk = document.getElementById("cat2");

let catX = 200, catY = 200;
let mouseX = 200, mouseY = 200;
let step = 0;
let faceRight = true;
let frame = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function sparkle(){
   const s = document.createElement("span"); 
   s.textContent = ["*", "+", "."][Math.floor(Math.random() * 3)];
   s.style.position = "fixed";
   s.style.left = (faceRight ? catX - 5 : catX + 140) + "px"; // her rump
   s.style.top = catY + 40 + Math.random() * 20 + "px";
   const colours = ["#d9e2d5", "#000000", "#8398a2", "#1c1e1a"];
   s.style.color = colours[Math.floor(Math.random() * colours.length)];
   s.style.fontSize = "18px"
   s.style.fontWeight = "bold";
   s.style.pointerEvents = "none";
   s.style.zIndex = 99998;
   document.body.appendChild(s);
   setTimeout(() => s.remove(), 700);
}

setInterval(() => {
  const dx = mouseX - catX;
  const dy = mouseY - catY;
  const dist = Math.hypot(dx, dy);
  const moving = dist > 80;

  if (moving) {
    catX += (dx / dist) * 3;
    catY += (dy / dist) * 3;
    step = 1 - step;
    if (Math.abs(dx) > 5) faceRight = dx > 0;
    sparkle();
  }

  const eyes = moving ? "o.o" : "^.^";
  const legs = moving && step ? "\\|    |/" : "/|    |\\";

  if (faceRight) {
     // head on the right, body + tail on the left
     catWalk.textContent =
      "      /\\_/\\\n" +
      "~~~~~( " + eyes + " )\n" +
      "      > u <\n" +
      "(         )\n" +
       "  " + legs;
  } else {
     // head on the left, body + tail on the right
      catWalk.textContent =
       " /\\_/\\\n" +
       "( " + eyes + " )~~~~~\n" +
       " > u <\n" +
       "(         )\n" +
       " " + legs;
  }

  cat.style.left = catX + "px";
  cat.style.top = catY + "px";
}, 60); 

const bubble = document.getElementById("bubble");
const catWords = ["meow!", "feed me code", "pet me more", "i want momo", "purrr..."];

cat.addEventListener("click", function () {
    console.log("cat clicked!"); 
    bubble.textContent = catWords[Math.floor(Math.random() * catWords.length)];
    bubble.style.display = "block";

    setTimeout(function() {
       bubble.style.display = "none";
    }, 1500);
    });
