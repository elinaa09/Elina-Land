const shows = document.querySelectorAll(".show");


shows.forEach(function (card) {
  const tilt = Math.random() * 10 - 5;
  const moveY = Math.random() * 40-20;
  const moveX = Math.random() * 30 - 15;
  card.computedStyleMap.transform = "translate(" +moveX + "px, " + moveY + "px) rotate(" + tilt + "deg)";
  });