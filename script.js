// ===== SCREEN 1 BUCIN LOGIC =====
const noBtn = document.getElementById("noBtn");
const tegaText = document.getElementById("tegaText");

let hoverCount = 0;

noBtn.style.position = "absolute";
noBtn.style.left = "50%";
noBtn.style.top = "70px";
noBtn.style.transform = "translateX(-50%)";

function moveButtonFar() {
  const padding = 20;
  const maxX = window.innerWidth - noBtn.offsetWidth - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  noBtn.style.transform = "none";
}

function shakeThenRun() {
  hoverCount++;

  noBtn.classList.add("shake");

  setTimeout(() => {
    noBtn.classList.remove("shake");

    if (hoverCount >= 3) {
      tegaText.style.display = "block";
    }

    moveButtonFar();
  }, 400);
}

noBtn.addEventListener("mouseenter", shakeThenRun);
noBtn.addEventListener("click", shakeThenRun);


let current = 1;
const screens = document.querySelectorAll(".screen");
const music = document.getElementById("bgMusic");

function show(n) {
  screens.forEach(s => s.classList.remove("active"));
  const sc = document.getElementById("screen" + n);
  sc.classList.add("active");

  const typing = sc.querySelector(".typing");
  if (typing) startTyping(typing);
}

document.querySelectorAll(".next").forEach(btn => {
  btn.addEventListener("click", function () {
    const parentScreen = this.closest(".screen");
    const nextScreen = parentScreen.nextElementSibling;

    if (nextScreen && nextScreen.classList.contains("screen")) {
      screens.forEach(s => s.classList.remove("active"));
      nextScreen.classList.add("active");

      const typing = nextScreen.querySelector(".typing");
      if (typing) startTyping(typing);
    }
  });
});


// typing effect
function startTyping(el) {
  const text = el.dataset.text;
  el.innerHTML = "";
  let i = 0;

  const interval = setInterval(() => {
    if (text[i] === "\n") {
      el.innerHTML += "<br>";
    } else {
      el.innerHTML += text[i];
    }

    i++;

    if (i >= text.length) {
      clearInterval(interval);
    }
  }, 70);
}





// halaman 1 (FADE IN MUSIC)
document.getElementById("yesBtn").onclick = () => {
  music.volume = 0;
  music.play();
  show(2);

  let fade = setInterval(() => {
    if (music.volume < 0.4) {
      music.volume += 0.05;
    } else {
      clearInterval(fade);
    }
  }, 200);
};

// ===== RESTART LOGIC =====
document.getElementById("restartBtn").onclick = () => {
  current = 1;

  // stop dan reset music
  music.pause();
  music.currentTime = 0;

  // reset hover count dan text
  hoverCount = 0;
  tegaText.style.display = "none";

  // reset posisi tombol no
  noBtn.style.left = "50%";
  noBtn.style.top = "70px";
  noBtn.style.transform = "translateX(-50%)";

  show(1);
};

// ===== LOVE FLOAT ANIMATION =====
function createLove() {
  const love = document.createElement("div");
  love.classList.add("love");
  love.innerHTML = "❤️";

  love.style.left = Math.random() * 100 + "vw";
  love.style.fontSize = (12 + Math.random() * 18) + "px";
  love.style.animationDuration = (4 + Math.random() * 4) + "s";

  document.querySelector("#screen2 .love-container").appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 8000);
}

setInterval(createLove, 300);

// ===== SCREEN 3 CHOICE LOGIC =====

const openBtn = document.getElementById("openBtn");
const noTryBtn = document.getElementById("noTryBtn");
const againBtn = document.getElementById("againBtn");

openBtn.onclick = () => {
  show(4); // lanjut ke screen setelah 3
};

noTryBtn.onclick = () => {
  show(9); // ke screen "try again"
};

againBtn.onclick = () => {
  show(3); // balik ke screen 3
};

// ===== COLORFUL SPARKLES =====

function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");

  const size = 6 + Math.random() * 10;
  sparkle.style.width = size + "px";
  sparkle.style.height = size + "px";

  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.bottom = "-20px";

  const colors = ["#ff8fab", "#ffd166", "#a0c4ff", "#cdb4db", "#bde0fe"];
  sparkle.style.background =
    colors[Math.floor(Math.random() * colors.length)];

  sparkle.style.animationDuration = (4 + Math.random() * 4) + "s";

  document.querySelector("#screen4 .sparkle-container")
    .appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 8000);
}

setInterval(createSparkle, 300);

// ===== BALLOON FLOAT =====
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.innerHTML = "🎈";

  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.animationDuration = (6 + Math.random() * 4) + "s";

  document.querySelector("#screen5 .balloon-container")
    .appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 10000);
}

setInterval(createBalloon, 800);


// ===== STAR TWINKLE =====
function createStar() {
  const star = document.createElement("div");
  star.classList.add("star");
  star.innerHTML = "✨";

  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.fontSize = (10 + Math.random() * 15) + "px";

  document.querySelector("#screen5 .star-container")
    .appendChild(star);

  setTimeout(() => {
    star.remove();
  }, 4000);
}

setInterval(createStar, 500);

document.getElementById("liattBtn").onclick = function() {
  show(7);
};

document.getElementById("gausahBtn").onclick = function() {
  show(10);
};

document.getElementById("againBtn2").onclick = function() {
  show(6);
};
