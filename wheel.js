 const games = [
   { name: "Racer",    link: "racer/racer.html" },
   { name: "Game 2",   link: "game2.html" },
   { name: "Game 2",   link: "game2.html" },
   { name: "Game 2",   link: "game2.html" },

 ];

const colours = ["#ffe66d", "#ff8fab", "#8ecae6", "#b5e48c"];

const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");
const result = document.getElementById("result");
const slice = 360 / games.length;   // size of each part

let part =[];
games.forEach(function (game, i) {
parts.push(colours[i % colours.length] + " " + (i * slice) + "deg " + ((i + 1) * slice) + "deg");
});

wheel.style.background = "conic-gradient(" + parts.join(", ") + ")";

 games.forEach(function (game, i) {
    const lable = document.createElement("span");
    lable.className = "lable";
    lable.textContent = game.name;
    const angle = i * slice + slice / 2;
    lable.style.transform = "translate(-50%, -50%) rotate(" + angle + "deg)translateY(-95px)";
    wheel.appendChild(label);
 });

 let rotation = 0;

 spinBtn.addEventListener("click", function () {
    spinBtn.disabled = true;
    rotation += 1440 + Math.random() *360;
    wheel.style.transform = "rotate(" + rotation + "deg)";

    setTimeout(function () {
      // figure out which slice is under the arrow
      const landed = (360 - (rotation% 360)) %360
      const game = games[Math.floor(landed / slice)];

      result.textContent = "You got " + game.name + "! Loading...";

      setTimeout(function () {
        window.location.href = game.link;
        }, 1500);
    }, 1500);
}, 4000) ;



