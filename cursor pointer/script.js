const arrow = document.getElementById("arrow");

document.addEventListener("mousemove", function (e) {
  // 1. O'qning markazini topamiz
  const rect = arrow.getBoundingClientRect();
  const markazX = rect.left + rect.width / 2;
  const markazY = rect.top + rect.height / 2;

  // 2. Markazdan sichqonchagacha bo'lgan masofa (x va y bo'yicha)
  const dx = e.clientX - markazX;
  const dy = e.clientY - markazY;

  // 3. Burchakni hisoblaymiz (radian -> gradus)
  const burchak = Math.atan2(dy, dx) * 180 / Math.PI;

  // 4. O'qni shu burchakka buramiz
  arrow.style.transform = "rotate(" + burchak + "deg)";
});