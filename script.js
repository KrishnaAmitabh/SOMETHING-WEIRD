/* ========== CURATED USELESS WEBSITES (ADD MORE ANYTIME) ========== */
const uselessSites = [
  "https://paint.toys/kintsugi/",
  "https://sandspiel.club/",
  "https://www.koalastothemax.com/",
  "https://pixelsfighting.com/",
  "https://randomcolour.com/",
  "https://cat-bounce.com/",
  "https://patatap.com/",
  "https://pointerpointer.com/",
  "https://eelslap.com/",
  "https://endless.horse/",
  "https://hackertyper.net/",
  "https://corndog.io/",
  "https://crouton.net/",
  "https://ismycomputeron.com/",
  "https://www.patience-is-a-virtue.org/",
  "https://burymewithmymoney.com/",
  "https://www.muchbetterthanthis.com/",
  "https://longdogechallenge.com/",
  "https://window-swap.com/",
  "https://radio.garden/",
  "https://asoftmurmur.com/",
  "https://slowroads.io/",
  "https://neal.fun/deep-sea/",
  "https://neal.fun/spend/",
  "https://neal.fun/password-game/"
];

let remainingSites = [...uselessSites];
let timerId = null;

function getRandomSite() {
  if (remainingSites.length === 0) {
    remainingSites = [...uselessSites];
  }
  const idx = Math.floor(Math.random() * remainingSites.length);
  const picked = remainingSites[idx];
  remainingSites.splice(idx, 1);
  return picked;
}

/* ========== ELEMENTS ========== */
const pleaseBtn = document.getElementById("please-btn");
const timerCard = document.getElementById("timer-card");
const timerNum = document.getElementById("timer-num");
const cancelBtn = document.getElementById("cancel-btn");
const weirdLogo = document.getElementById("weird-logo");
const statusNote = document.getElementById("status-note");
const blooperBtn = document.getElementById("blooper-btn");
const blooperText = document.getElementById("blooper-text");

/* ========== MAIN HOOK: PLEASE BUTTON -> TIMER -> AUTO OPEN ========== */
/* ========== MAIN HOOK: PLEASE BUTTON -> TIMER -> OPEN SITE BTN ========== */
const openSiteBtn = document.getElementById("open-site-btn");
let readySite = null;

pleaseBtn.addEventListener("click", () => {
  if (timerId) clearInterval(timerId);

  readySite = getRandomSite();
  let secondsLeft = 3;

  openSiteBtn.classList.add("hidden");
  timerNum.textContent = secondsLeft;
  timerCard.classList.remove("hidden");
  pleaseBtn.disabled = true;

  timerId = setInterval(() => {
    secondsLeft -= 1;
    timerNum.textContent = secondsLeft;

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      openSiteBtn.classList.remove("hidden");
    }
  }, 1000);
});

openSiteBtn.addEventListener("click", () => {
  if (readySite) {
    window.open(readySite, "_blank", "noopener,noreferrer");
  }
  timerCard.classList.add("hidden");
  openSiteBtn.classList.add("hidden");
  pleaseBtn.disabled = false;
});

cancelBtn.addEventListener("click", () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  timerCard.classList.add("hidden");
  openSiteBtn.classList.add("hidden");
  pleaseBtn.disabled = false;
});

cancelBtn.addEventListener("click", () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  timerCard.classList.add("hidden");
  pleaseBtn.disabled = false;
});

/* ========== WEIRD SHAPE LOGO CLICK ========== */
let logoTurns = 0;
const logoHues = [0, 45, 110, 195, 270];

weirdLogo.addEventListener("click", () => {
  logoTurns += 1;
  const randomAngle = Math.floor(Math.random() * 40) - 20;
  const hue = logoHues[logoTurns % logoHues.length];
  weirdLogo.style.transform = `rotate(${randomAngle}deg) scale(1.08)`;
  weirdLogo.style.filter = `hue-rotate(${hue}deg)`;
});

/* ========== SCROLL-DOWN EXPLORE BUTTONS (COMING SOON) ========== */
const soonMessages = {
  computer: "computer is still booting up... check back later.",
  other: "other stuff is still in my head. coming soon.",
  surprise: "surprise: nothing here yet. try the yellow button above."
};

document.querySelectorAll("[data-soon]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-soon");
    statusNote.textContent = soonMessages[key] || "coming soon.";
  });
});

/* ========== BLOOPER / EASTER EGG FOOTER ========== */
const bloopers = [
  "i told you not to touch this.",
  "congrats, you found nothing.",
  "error 418: i am a teapot.",
  "okay, go back to the yellow button.",
  "still here?",
  "this line took 2 seconds to write."
];

blooperBtn.addEventListener("click", () => {
  const msg = bloopers[Math.floor(Math.random() * bloopers.length)];
  blooperText.textContent = msg;
  blooperText.classList.remove("hidden");
});
