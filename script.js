// ================= GLOBAL CONFIGURATION & STATE =================
const CORRECT_PIN = "200606"; 
let enteredPin = "200606";
let blownCandlesCount = 0;
let isCardAnimating = false;

// Lyrics control variables
let lastLyricIndex = -1;
let lyricTimer = null;
let currentElapsedSeconds = 0; // Our smart backup timer!

// ================= LYRICS DATABASE ("LOVE ME NOT" - COMPATIBLE WITH MUSIC VIDEO AUDIO) =================
const lyrics = [
  { time: 0, text: "Press play to hear your song... ✨" },
  { time: 2.0, text: "How did I get here?..." },
  { time: 8.0, text: "Come home..." },
  { time: 12.0, text: "Waiting for the beat... 🎧" },
  
  // ⚡ The lyrics now start EXACTLY here at 16.0 seconds!
  { time: 16.0, text: "See, right now, I need you, I'll meet you somewhere now..." },
  { time: 20.0, text: "You up now, I see you, I get you, take care now..." },
  { time: 24.0, text: "Slow down, be cool, I miss you, come here now..." },
  { time: 28.0, text: "It's yours now, keep it, I'll hold out until now..." },
  { time: 32.0, text: "I need you right now, once I leave you I'm strung out..." },
  { time: 36.0, text: "If I get you, I'm slowly breaking down..." },
  
  // Chorus
  { time: 39.7, text: "And, oh, it's hard to see you, but I wish you were right here... ❤️" },
  { time: 44.3, text: "Oh, it's hard to leave you when I get you everywhere..." },
  { time: 48.5, text: "All this time I'm thinking we could never be a pair..." },
  { time: 52.7, text: "Oh, no, I don't need you, but I miss you, come here..." },
  
  { time: 56.7, text: "And, oh, it's hard to see you, but I wish you were right here... ✨" },
  { time: 61.0, text: "Oh, it's hard to leave you when I get you everywhere..." },
  { time: 65.3, text: "All this time, I'm thinking I'm strong enough to sink it..." },
  { time: 69.3, text: "Oh, no, I don't need you, but I miss you, come here..." },
  
  // Post-Chorus
  { time: 73.3, text: "He love me not, he loves me... 🌸" },
  { time: 75.8, text: "He holds me tight then lets me go..." },
  { time: 77.9, text: "He love me not, he loves me..." },
  { time: 79.9, text: "He holds me tight then lets me go..." },
  
  // Verse 2
  { time: 82.3, text: "Soon as you leave me, we always lose connection..." },
  { time: 86.5, text: "It's gettin' messy, I fiend for your affection..." },
  { time: 90.7, text: "Don't loosen your grip, got a hold on me..." },
  { time: 94.5, text: "Now, forever, let's get back together... 💞" },
  
  // Bridge
  { time: 99.5, text: "Lord, take it so far away..." },
  { time: 103.8, text: "I pray that, God, we don't break..." },
  { time: 108.3, text: "I want you to take me up and down..." },
  { time: 112.8, text: "And 'round and 'round again... 🔄" },
  
  // Chorus
  { time: 115.7, text: "And, oh, it's hard to see you, but I wish you were right here... ❤️" },
  { time: 119.8, text: "Oh, it's hard to leave you when I get you everywhere..." },
  { time: 124.2, text: "All this time I'm thinking we could never be a pair..." },
  { time: 128.3, text: "Oh, no, I don't need you, but I miss you, come here..." },
  
  { time: 132.3, text: "And, oh, it's hard to see you but I wish you were right here... ✨" },
  { time: 136.7, text: "Oh, it's hard to leave you when I get you everywhere..." },
  { time: 141.0, text: "All this time, I'm thinking I'm strong enough to sink it..." },
  { time: 145.0, text: "Oh, no, I don't need you, but I miss you, come here..." },
  
  // Petals Section
  { time: 149.1, text: "He love me not, he loves me... 🌸" },
  { time: 151.4, text: "He holds me tight then lets me go..." },
  { time: 153.6, text: "He love me not, he loves me..." },
  { time: 155.6, text: "He holds me tight then lets me go..." },
  { time: 157.7, text: "He love me not, he loves me..." },
  { time: 159.9, text: "He holds me tight then lets me go..." },
  { time: 162.0, text: "He love me not, he loves me..." },
  { time: 164.1, text: "He holds me tight then lets me go..." },
  
  // Outro
  { time: 166.2, text: "You're gonna say that you're sorry at the end of the night... 🌃" },
  { time: 174.4, text: "Wake up in the morning and everything's alright... ☀️" },
  { time: 182.7, text: "At the end of our story, you're holding me tight..." },
  { time: 191.0, text: "I don't need to worry, am I out of my mind?..." },
  
  // Final Chorus
  { time: 198.1, text: "And, oh, it's hard to see you, but I wish you were right here... ❤️" },
  { time: 203.0, text: "Oh, it's hard to leave you when I get you everywhere..." },
  { time: 207.1, text: "All this time I'm thinking we could never be a pair..." },
  { time: 211.3, text: "Oh, no, I don't need you, but I miss you, come here..." },
  { time: 215.3, text: "And, oh, it's hard to see you, but I wish you were right here... ✨" },
  { time: 219.5, text: "Oh, it's hard to leave you when I get you everywhere..." }
];

// ================= HEARTS GENERATOR =================
function spawnHearts() {
  const heartSymbols = ["❤️", "💖", "✨", "🌸", "🎈"];
  setInterval(() => {
    if (document.getElementById("phase1").classList.contains("hidden")) {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = Math.random() * 3 + 2 + "s";
      heart.style.opacity = Math.random();
      heart.style.fontSize = Math.random() * 20 + 15 + "px";
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 5000);
    }
  }, 300);
}

// ================= PASSCODE SYSTEM =================
function pressKey(num) {
  if (enteredPin.length < 6) {
    enteredPin += num;
    updatePinDisplay();
  }
}

// Support clearing pin
function clearPin() {
  enteredPin = "";
  updatePinDisplay();
}

function updatePinDisplay() {
  const display = document.getElementById("pinDisplay");
  if (display) {
    display.innerText = "•".repeat(enteredPin.length) || "";
  }
}

function submitPin() {
  if (enteredPin === CORRECT_PIN) {
    document.getElementById("phase1").classList.add("hidden");
    document.getElementById("phase2").classList.remove("hidden");
    spawnHearts();
  } else {
    const error = document.getElementById("errorMsg");
    error.classList.remove("opacity-0");
    clearPin();
    setTimeout(() => {
      error.classList.add("opacity-0");
    }, 2000);
  }
}

document.addEventListener("keydown", (event) => {
  if (!document.getElementById("phase2").classList.contains("hidden")) return;
  if (event.key >= "0" && event.key <= "9") {
    pressKey(event.key);
  } else if (event.key === "Backspace" || event.key === "Delete") {
    clearPin();
  } else if (event.key === "Enter") {
    submitPin();
  }
});

// ================= POLAROID STACK CYCLE SYSTEM =================
function cycleCard(clickedCard) {
  if (isCardAnimating) return;

  const stack = document.getElementById("cardStack");
  const allCards = Array.from(stack.querySelectorAll(".polaroid-card"));

  const topCard = allCards.reduce((highest, current) => {
    const currentZ = parseInt(current.style.zIndex) || 0;
    const highestZ = parseInt(highest.style.zIndex) || 0;
    return currentZ > highestZ ? current : highest;
  });

  if (clickedCard !== topCard) return;

  isCardAnimating = true;
  clickedCard.classList.add("fly-away");

  setTimeout(() => {
    const minZ = Math.min(...allCards.map(c => parseInt(c.style.zIndex) || 0));
    clickedCard.style.zIndex = minZ - 10;
    clickedCard.classList.remove("fly-away");

    setTimeout(() => {
      const sorted = allCards.sort((a, b) => (parseInt(a.style.zIndex) || 0) - (parseInt(b.style.zIndex) || 0));
      sorted.forEach((c, index) => {
        c.style.zIndex = (index + 1) * 10;
      });
      isCardAnimating = false;
    }, 150);
  }, 500);
}

function goToPhase3() {
  document.getElementById("phase2").classList.add("hidden");
  document.getElementById("phase3").classList.remove("hidden");
}

// ================= CAKE & CANDLES =================
function blowCandle(id) {
  const candle = document.getElementById(id);
  const flame = candle.querySelector(".flame");
  if (flame && !flame.classList.contains("hidden")) {
    flame.classList.add("hidden");
    blownCandlesCount++;
    
    if (blownCandlesCount === 3) {
      const btn = document.getElementById("finalSurpriseBtn");
      btn.disabled = false;
      btn.innerText = "Unlock Grand Surprise! ✨";
      btn.classList.remove("bg-white/20", "cursor-not-allowed");
      btn.classList.add("bg-white", "text-pink-600", "hover:scale-105");
    }
  }
}

// ================= LYRICS & MUSIC SYSTEM =================
function goToPhase4() {
  document.getElementById("phase3").classList.add("hidden");
  document.getElementById("phase4").classList.remove("hidden");
  toggleMusic(); 
}

function toggleMusic() {
  const audio = document.getElementById("bgMusic");
  const icon = document.getElementById("musicIcon");
  if (!audio) return;

  if (audio.paused) {
    audio.play().catch(e => console.log("Audio play blocked, but lyrics will still play!"));
    icon.classList.replace("fa-play", "fa-pause");
    startLyrics();
  } else {
    audio.pause();
    icon.classList.replace("fa-pause", "fa-play");
    stopLyrics();
  }
}

function startLyrics() {
  stopLyrics(); // Reset any active loops
  
  // Update lyrics every 100 milliseconds for smooth real-time syncing!
  lyricTimer = setInterval(() => {
    const audio = document.getElementById("bgMusic");
    
    if (audio && !audio.paused && audio.currentTime > 0) {
      // 1. If audio is playing fine, use the exact file time
      currentElapsedSeconds = audio.currentTime;
    } else {
      // 2. If audio is loading or blocked, use our manual timer so the lyrics still work!
      currentElapsedSeconds += 0.1;
    }
    
    updateLyricsDisplay(currentElapsedSeconds);
  }, 100);
}

function stopLyrics() {
  if (lyricTimer) {
    clearInterval(lyricTimer);
    lyricTimer = null;
  }
}

function updateLyricsDisplay(time) {
  const lyricContainer = document.getElementById("lyricContainer");
  if (!lyricContainer) return;

  let currentLyric = lyrics[0];
  let activeIndex = 0;

  for (let i = 0; i < lyrics.length; i++) {
    if (time >= lyrics[i].time) {
      currentLyric = lyrics[i];
      activeIndex = i;
    }
  }

  if (activeIndex !== lastLyricIndex) {
    lastLyricIndex = activeIndex;
    lyricContainer.innerHTML = `<span class="lyric-pop">${currentLyric.text}</span>`;
  }
}

// ================= SYSTEM RESET =================
function resetApp() {
  const audio = document.getElementById("bgMusic");
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
  document.getElementById("musicIcon").classList.replace("fa-pause", "fa-play");
  stopLyrics();

  enteredPin = "";
  blownCandlesCount = 0;
  lastLyricIndex = -1;
  currentElapsedSeconds = 0;
  updatePinDisplay();

  document.querySelectorAll(".flame").forEach(flame => {
    flame.classList.remove("hidden");
  });

  const btn = document.getElementById("finalSurpriseBtn");
  btn.disabled = true;
  btn.innerText = "Blow out all candles first!";
  btn.className = "mt-12 px-8 py-3 bg-white/20 text-white font-semibold rounded-full shadow-lg transition-all duration-300 cursor-not-allowed";

  const lyricContainer = document.getElementById("lyricContainer");
  if (lyricContainer) {
    lyricContainer.innerHTML = "Press play to hear your song... ✨";
  }

  document.getElementById("phase4").classList.add("hidden");
  document.getElementById("phase3").classList.add("hidden");
  document.getElementById("phase2").classList.add("hidden");
  document.getElementById("phase1").classList.remove("hidden");
}