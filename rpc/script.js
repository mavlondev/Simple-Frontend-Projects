const ICONS = {rock:"fa-hand-back-fist", scissors:"fa-hand-scissors", paper:"fa-hand"};
const NAMES = {rock:"Tosh", scissors:"Qaychi", paper:"Qog’oz"};
const BEATS = {rock:"scissors", scissors:"paper", paper:"rock"};
let s = {w:0,d:0,l:0,streak:0,best:0,hist:[]};
let busy = false;
const $ = id => document.getElementById(id);
const btns = document.querySelectorAll(".choices button");

function setHand(el, key){ el.innerHTML = '<i class="fa-solid ' + (key ? ICONS[key] : "fa-question") + '"></i>'; }

function render(){
  $("w").textContent = s.w; $("d").textContent = s.d; $("l").textContent = s.l;
  $("streak").textContent = s.streak; $("best").textContent = s.best;
  $("history").innerHTML = s.hist.slice(-12).map(h => '<span class="dot ' + h + '"></span>').join("");
}

function play(player){
  if (busy) return;
  busy = true;
  btns.forEach(b => b.disabled = true);
  const res = $("result");
  res.className = "result"; res.textContent = "Kompyuter o’ylamoqda…";
  const pH = $("pHand"), cH = $("cHand");
  setHand(pH, "rock"); setHand(cH, "rock");
  pH.classList.add("shake"); cH.classList.add("shake");

  setTimeout(() => {
    pH.classList.remove("shake"); cH.classList.remove("shake");
    const keys = Object.keys(ICONS);
    const comp = keys[Math.floor(Math.random() * keys.length)];
    setHand(pH, player); setHand(cH, comp);

    let outcome;
    if (player === comp) outcome = "draw";
    else if (BEATS[player] === comp) outcome = "win";
    else outcome = "lose";

    if (outcome === "win"){ s.w++; s.streak++; s.best = Math.max(s.best, s.streak); res.textContent = "Siz yutdingiz! " + NAMES[player] + " " + NAMES[comp] + "ni yengadi"; }
    else if (outcome === "lose"){ s.l++; s.streak = 0; res.textContent = "Siz yutqazdingiz. " + NAMES[comp] + " " + NAMES[player] + "ni yengdi"; }
    else { s.d++; res.textContent = "Durang! Ikkalangiz ham " + NAMES[player].toLowerCase() + " tanladingiz"; }

    res.className = "result " + outcome;
    s.hist.push(outcome);
    render();
    busy = false;
    btns.forEach(b => b.disabled = false);
  }, 650);
}

btns.forEach(b => b.addEventListener("click", () => play(b.dataset.c)));
$("reset").addEventListener("click", () => {
  s = {w:0,d:0,l:0,streak:0,best:0,hist:[]};
  setHand($("pHand")); setHand($("cHand"));
  $("result").className = "result"; $("result").textContent = "Tanlovingizni qiling";
  render();
});
render();