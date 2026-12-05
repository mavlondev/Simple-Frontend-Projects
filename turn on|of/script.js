const toggle = document.getElementById("toggle");
const holat = document.getElementById("holat");

let yoqilgan = false;

toggle.onclick = function () {
  yoqilgan = !yoqilgan;

  if (yoqilgan) {
    toggle.classList.add("on");
    holat.textContent = "Yoqilgan";
  } else {
    toggle.classList.remove("on");
    holat.textContent = "O'chiq";
  }

  toggle.setAttribute("aria-pressed", yoqilgan);
};