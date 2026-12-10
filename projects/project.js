const shows = document.querySelectorAll(".show");

exhibits.forEach(function (card) {
  const tilt = Math.random() * 6 - 3;   // a number between -3 and 3
  card.style.transform = "rotate(" + tilt + "deg)";
});

