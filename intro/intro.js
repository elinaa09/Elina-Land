const bgMusic = new Audio("../sounds/bg.mp3");
bgMusic.loop = true;

const clickSound = new Audio("../sounds/click.mp3");

// waving
const frames = [
    "../assets/wave1.png",
    "../assets/wave2.png"
];

frames.forEach(function (path) {
    const img = new Image();
    img.src = path;
});

const wave = document.getElementById("wave");
let current = 0;

setInterval(function () {
    current = (current + 1) % frames.length;
    wave.src = frames[current];
},420);

document.addEventListener("click", function () {
    bgMusic.play();
}, { once: true });

const facts = [
    "Mac Demarco is mine favouritee artist",
    "No matter what music is always playing in my head",
    "I loveee animals",
    "I hate loud noises"
];

const jar = document.getElementById("jar");
const factNote = document.getElementById("factNote");

jar.addEventListener("click", function(){
    factNote.textContent = facts[Math.floor(Math.random() * facts.length)];
    factNote.style.display = "block";
});





 
