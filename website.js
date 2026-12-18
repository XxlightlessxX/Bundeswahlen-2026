// ==========================================
// 1. ANIMATIONS-DESIGN
// ==========================================

const extraStyle = document.createElement("style");

extraStyle.textContent = `

/* Seitenlade-Animation */

body {
    animation: pageLoad 0.8s ease;
}

@keyframes pageLoad {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* Animierter Header */

.header {
    position: relative;
    overflow: hidden;
}

.header::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: -100%;
    width: 100%;
    height: 2px;
    background: #49aaf0;
    animation: headerLine 2s ease forwards;
}

@keyframes headerLine {
    to { left: 0; }
}

/* Logo Animation */

.logo {
    transition: transform 0.3s ease;
}

.logo:hover {
    transform: scale(1.04);
}

/* Navigation Animation */

.navigation a {
    position: relative;
    transition: color 0.3s, transform 0.3s;
}

.navigation a::after {
    content: "";
    position: absolute;
    bottom: -7px;
    left: 0;
    width: 0;
    height: 2px;
    background: #49aaf0;
    transition: width 0.3s;
}

.navigation a:hover {
    transform: translateY(-3px);
}

.navigation a:hover::after {
    width: 100%;
}

/* Breaking News Laufband */

.news-ticker {
    display: flex;
    align-items: center;
    overflow: hidden;
    background: #17243b;
    border-bottom: 1px solid #45536b;
    height: 42px;
}

.ticker-label {
    background: #b83232;
    padding: 12px;
    font-weight: bold;
    font-size: 11px;
    white-space: nowrap;
    z-index: 2;
}

.ticker-content {
    white-space: nowrap;
    animation: tickerMove 24s linear infinite;
    font-size: 13px;
    padding-left: 100%;
}

@keyframes tickerMove {
    from { transform: translateX(0); }
    to { transform: translateX(-100%); }
}

.news-ticker:hover .ticker-content {
    animation-play-state: paused;
}

/* Artikel Reveal */

.reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

/* Bild Hover */

.main-image {
    transition: transform 0.4s ease, filter 0.4s ease;
    cursor: zoom-in;
}

.main-image:hover {
    transform: scale(1.025);
    filter: brightness(1.12);
}

/* Seitenleisten-Karten */

.side-news {
    transition: all 0.3s ease;
    border-radius: 5px;
    padding-left: 10px;
    padding-right: 10px;
}

.side-news:hover {
    transform: translateX(7px);
    background: rgba(73,170,240,0.12);
}

/* Animierte Buttons */

button {
    transition: transform 0.2s ease, filter 0.2s ease;
}

button:hover {
    filter: brightness(1.2);
    transform: scale(1.04);
}

button:active {
    transform: scale(0.95);
}

/* Suchfeld */

#searchInput {
    transition: box-shadow 0.3s, border 0.3s;
}

#searchInput:focus {
    outline: none;
    border: 1px solid #49aaf0 !important;
    box-shadow: 0 0 12px rgba(73,170,240,0.4);
}

/* Lesefortschritt */

#readingProgress {
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0;
    background: #49aaf0;
    z-index: 999;
}

/* Zurück nach oben */

#topButton {
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 45px;
    height: 45px;
    border: none;
    border-radius: 50%;
    background: #278bd0;
    color: white;
    font-size: 23px;
    cursor: pointer;
    display: none;
    z-index: 100;
    box-shadow: 0 4px 15px rgba(0,0,0,0.4);
}

/* Bild Modal */

#imageModal {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.93);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 200;
    cursor: zoom-out;
}

#imageModal img {
    max-width: 90%;
    max-height: 85%;
    animation: zoomIn 0.35s ease;
}

@keyframes zoomIn {
    from { transform: scale(0.7); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

/* Pulsierender Punkt */

.live-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    background: #ef4444;
    border-radius: 50%;
    margin-right: 6px;
    animation: pulse 1.3s infinite;
}

@keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(239,68,68,0.7); }
    70% { box-shadow: 0 0 0 9px rgba(239,68,68,0); }
    100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); }
}

/* Weniger Bewegung bei entsprechender Systemeinstellung */

@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}

`;

document.head.appendChild(extraStyle);


// ==========================================
// 2. LIVE-UHR
// ==========================================

const headerRight = document.querySelector(".header-right");

if (headerRight) {
    const clock = document.createElement("div");
    clock.style.marginTop = "5px";
    clock.style.fontSize = "12px";
    headerRight.appendChild(clock);

    function updateClock() {
        clock.textContent = new Date().toLocaleTimeString("de-DE");
    }

    updateClock();
    setInterval(updateClock, 1000);
}


// ==========================================
// 3. FIKTIONS-HINWEIS
// ==========================================


const notice = document.createElement("div");

const navigation = document.querySelector(".navigation");

if (navigation) {
    navigation.after(notice);
}


// ==========================================
// 4. ANIMIERTES NEWS-LAUFBAND
// ==========================================

const ticker = document.createElement("div");

ticker.className = "news-ticker";

ticker.innerHTML = `
    <div class="ticker-label">
        <span class="live-dot"></span>NEWS
    </div>

    <div class="ticker-content">
        Yo leute was geht ehmm siht das cool aus sollte sich entlos loopen hoffe es funktioniert Ws?
    </div>
`;

if (notice) {
    notice.after(ticker);
}


// ==========================================
// 5. SUCHFUNKTION
// ==========================================

const searchContainer = document.createElement("div");

searchContainer.style.cssText = `
    display: flex;
    gap: 10px;
    padding: 15px 35px;
    background: #17243b;
`;

searchContainer.innerHTML = `
    <input
        type="text"
        id="searchInput"
        placeholder="Nachrichten durchsuchen..."
        style="
            flex: 1;
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #536985;
            background: #263a59;
            color: white;
        "
    >

    <button id="searchButton"
        style="
            padding: 10px 18px;
            background: #278bd0;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        "
    >Suchen</button>
`;

if (navigation) {
    navigation.after(searchContainer);
}

const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");

function searchNews() {
    const term = searchInput.value.toLowerCase().trim();

    const article = document.querySelector(".main-news");

    if (article) {
        article.style.display =
            article.textContent.toLowerCase().includes(term) ? "" : "none";
    }

    document.querySelectorAll(".side-news").forEach(item => {
        item.style.display =
            item.textContent.toLowerCase().includes(term) ? "" : "none";
    });
}

searchButton.addEventListener("click", searchNews);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") searchNews();
});

searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
        document.querySelector(".main-news").style.display = "";

        document.querySelectorAll(".side-news").forEach(item => {
            item.style.display = "";
        });
    }
});


// ==========================================
// 6. ELEMENTE BEIM SCROLLEN EINBLENDEN
// ==========================================

const revealElements = document.querySelectorAll(
    ".article-text h2, .article-text h3, .article-text p, .sidebar, .main-image"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ==========================================
// 7. LESEFORTSCHRITT
// ==========================================

const progress = document.createElement("div");
progress.id = "readingProgress";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progress.style.width = percentage + "%";
});


// ==========================================
// 8. BILD VERGRÖSSERN
// ==========================================

const mainImage = document.querySelector(".main-image");

if (mainImage) {
    const modal = document.createElement("div");
    modal.id = "imageModal";

    const enlargedImage = document.createElement("img");
    enlargedImage.src = mainImage.src;
    enlargedImage.alt = mainImage.alt;

    modal.appendChild(enlargedImage);
    document.body.appendChild(modal);

    mainImage.addEventListener("click", () => {
        modal.style.display = "flex";
    });

    modal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            modal.style.display = "none";
        }
    });
}


// ==========================================
// 9. NOTEN SPEICHERN
// ==========================================

document.querySelectorAll(".sidebar input").forEach((input, index) => {
    const key = "schulprojekt_note_" + index;

    const saved = localStorage.getItem(key);

    if (saved !== null) {
        input.value = saved;
    }

    input.addEventListener("change", () => {
        if (input.value === "") {
            localStorage.removeItem(key);
            return;
        }

        const grade = Number(input.value);

        if (!Number.isInteger(grade) || grade < 1 || grade > 6) {
            alert("Bitte eine ganze Note zwischen 1 und 6 eingeben.");
            input.value = "";
            localStorage.removeItem(key);
            return;
        }

        localStorage.setItem(key, grade);
        alert("Note wurde gespeichert!");
    });
});


// ==========================================
// 10. NACH OBEN BUTTON
// ==========================================

const topButton = document.createElement("button");

topButton.id = "topButton";
topButton.textContent = "↑";
topButton.title = "Nach oben";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    topButton.style.display =
        window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ==========================================
// 11. NAVIGATION
// ==========================================

document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const section = link.textContent.trim();

        if (section === "Startseite") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (section === "Politik") {
            document.querySelector(".main-news").scrollIntoView({
                behavior: "smooth"
            });
        } else if (section === "Faktencheck") {
            notice.scrollIntoView({ behavior: "smooth" });
        } else {
            alert("Der Bereich '" + section +
                "' ist in diesem Schulprojekt noch nicht vorhanden.");
        }
    });
});

console.log("Nachrichten-Website mit Animationen geladen!");
// ==========================================
// SOUND EFFECTS
// ==========================================

let audioContext;

function getAudioContext() {
    if (!audioContext) {
        audioContext = new (
            window.AudioContext || window.webkitAudioContext
        )();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    return audioContext;
}


// Einzelnen Ton erzeugen

function playTone(frequency, duration, volume = 0.12, type = "sine") {
    const audio = getAudioContext();

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(volume, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start();
    oscillator.stop(audio.currentTime + duration);
}


// HAPPY SOUND – Note erfolgreich gespeichert

function happySound() {
    playTone(523.25, 0.15);
    
    setTimeout(() => playTone(659.25, 0.15), 100);

    setTimeout(() => playTone(783.99, 0.3), 200);

    setTimeout(() => playTone(1046.50, 0.4), 350);
}


// ERROR SOUND – falsche Eingabe

function errorSound() {
    playTone(220, 0.25, 0.15, "sawtooth");

    setTimeout(() => {
        playTone(165, 0.35, 0.15, "sawtooth");
    }, 180);
}


// CLICK SOUND

function clickSound() {
    playTone(700, 0.06, 0.04);
}


// SEARCH SOUND

function searchSound() {
    playTone(600, 0.08, 0.07);

    setTimeout(() => {
        playTone(850, 0.12, 0.07);
    }, 90);
}


// ==========================================
// SOUND EFFECTS
// ==========================================

// Audio-System einmalig erstellen
let soundSystem = null;

function getSoundSystem() {
if (!soundSystem) {
const AudioEngine =
window.AudioContext || window.webkitAudioContext;

    if (!AudioEngine) {
        console.warn("Audio wird von diesem Browser nicht unterstützt.");
        return null;
    }

    soundSystem = new AudioEngine();
}

return soundSystem;

}

// Einzelnen Ton abspielen
function playTone(frequency, duration, volume = 0.1, type = "sine") {

const audio = getSoundSystem();

if (!audio) return;

if (audio.state === "suspended") {
    audio.resume();
}

const oscillator = audio.createOscillator();
const gain = audio.createGain();

oscillator.type = type;
oscillator.frequency.setValueAtTime(
    frequency,
    audio.currentTime
);

gain.gain.setValueAtTime(0.001, audio.currentTime);
gain.gain.linearRampToValueAtTime(
    volume,
    audio.currentTime + 0.02
);

gain.gain.exponentialRampToValueAtTime(
    0.001,
    audio.currentTime + duration
);

oscillator.connect(gain);
gain.connect(audio.destination);

oscillator.start(audio.currentTime);
oscillator.stop(audio.currentTime + duration);

}

// HAPPY SOUND
function happySound() {
playTone(523, 0.15);
setTimeout(() => playTone(659, 0.15), 120);
setTimeout(() => playTone(784, 0.2), 240);
setTimeout(() => playTone(1047, 0.35), 360);
}

// ERROR SOUND
function errorSound() {
playTone(220, 0.25, 0.12, "sawtooth");

setTimeout(() => {
    playTone(165, 0.3, 0.12, "sawtooth");
}, 180);

}

// BUTTON SOUND
function clickSound() {
playTone(700, 0.06, 0.035);
}

// ==========================================
// NOTENFELDER
// ==========================================

document.querySelectorAll(".sidebar input").forEach(input => {

input.addEventListener("change", () => {

    if (input.value.trim() === "") return;

    const grade = Number(input.value);

    if (Number.isInteger(grade) && grade >= 1 && grade <= 6) {
        happySound();
    } else {
        errorSound();
    }

});

});

// ==========================================
// BUTTON SOUNDS
// ==========================================

document.querySelectorAll("button").forEach(button => {

button.addEventListener("click", clickSound);

});

console.log("Sound-System erfolgreich geladen!");

// ==========================================
// INDIE GAME BACKGROUND MUSIC
// ==========================================

let bgMusicContext = null;
let bgMusicTimer = null;
let bgMusicPlaying = false;
let bgMusicGain = null;

// Melodie: entspannt, verspielt, leicht retro
const melody = [
    392, 440, 523, 440,
    349, 392, 440, 392,
    523, 587, 659, 587,
    440, 392, 349, 392
];

function playMusicNote(frequency, startTime, duration) {

    const osc = bgMusicContext.createOscillator();
    const gain = bgMusicContext.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(0.045, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        startTime + duration
    );

    osc.connect(gain);
    gain.connect(bgMusicGain);

    osc.start(startTime);
    osc.stop(startTime + duration);
}


function playBassNote(frequency, startTime) {

    const osc = bgMusicContext.createOscillator();
    const gain = bgMusicContext.createGain();

    osc.type = "triangle";
    osc.frequency.value = frequency;

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(0.035, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        startTime + 0.6
    );

    osc.connect(gain);
    gain.connect(bgMusicGain);

    osc.start(startTime);
    osc.stop(startTime + 0.65);
}


// Eine Melodie abspielen
function playMusicLoop() {

    const start = bgMusicContext.currentTime + 0.1;

    melody.forEach((note, index) => {
        playMusicNote(note, start + index * 0.42, 0.35);
    });

    // Sanfter Bass im Hintergrund
    playBassNote(130.81, start);
    playBassNote(98, start + 1.68);
    playBassNote(110, start + 3.36);
    playBassNote(130.81, start + 5.04);
}


// Musik starten
async function startBackgroundMusic() {

    if (!bgMusicContext) {

        const AudioEngine =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioEngine) return;

        bgMusicContext = new AudioEngine();

        bgMusicGain = bgMusicContext.createGain();
        bgMusicGain.gain.value = 0.5;
        bgMusicGain.connect(bgMusicContext.destination);
    }

    await bgMusicContext.resume();

    if (bgMusicPlaying) return;

    bgMusicPlaying = true;

    playMusicLoop();

    bgMusicTimer = setInterval(() => {
        if (bgMusicPlaying) {
            playMusicLoop();
        }
    }, 6720);
}


// Musik stoppen
function stopBackgroundMusic() {

    bgMusicPlaying = false;

    clearInterval(bgMusicTimer);

    if (bgMusicGain && bgMusicContext) {
        bgMusicGain.gain.setTargetAtTime(
            0,
            bgMusicContext.currentTime,
            0.15
        );
    }
}


// ==========================================
// MUSIK BUTTON
// ==========================================

const musicButton = document.createElement("button");

musicButton.textContent = "♫ Musik: AUS";

musicButton.style.cssText = `
    position: fixed;
    top: 15px;
    right: 15px;
    z-index: 999;
    padding: 10px 15px;
    background: #278bd0;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
`;

document.body.appendChild(musicButton);

musicButton.addEventListener("click", async () => {

    if (!bgMusicPlaying) {

        await startBackgroundMusic();

        if (bgMusicPlaying) {
            musicButton.textContent = "♫ Musik: AN";
        }

    } else {

        stopBackgroundMusic();
        musicButton.textContent = "♫ Musik: AUS";

    }

});