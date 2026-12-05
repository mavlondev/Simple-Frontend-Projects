let son = 0;

const count = document.getElementById("count");
const minus = document.getElementById("minus");

function yangila() {
  count.textContent = son;
}

document.getElementById("plus").onclick = function () {
  son = son + 1;
  yangila();
};

minus.onclick = function () {
  // Son 0 dan katta bo'lsagina kamaytiramiz
  if (son > 0) {
    son = son - 1;
    yangila();
  }
};

document.getElementById("reset").onclick = function () {
  son = 0;
  yangila();
};