// Kata-kata formal untuk cewek
const quotes = [
    "Tetap menjadi dirimu, itu sudah cukup istimewa.",
    "Senyummu menghadirkan suasana yang tenang.",
    "Ketekunanmu selalu membawamu ke arah yang baik.",
    "Kehadiranmu memberi warna dalam setiap percakapan.",
    "Semoga setiap langkahmu mendekatkan pada hal-hal baik."
];

const container = document.getElementById("quoteGrid");

// Isi teks tiap kolom
quotes.forEach(text => {
    const box = document.createElement("div");
    box.className = "quote-box";
    box.innerText = text;
    container.appendChild(box);
});

// ======================
// ANIMASI KRISTAL
// ======================
const crystalArea = document.getElementById("crystalBackground");

for (let i = 0; i < 25; i++) {
    const crystal = document.createElement("div");
    crystal.classList.add("crystal");

    const left = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = 10 + Math.random() * 10;

    crystal.style.left = left + "vw";
    crystal.style.animationDelay = delay + "s";
    crystal.style.animationDuration = duration + "s";

    crystalArea.appendChild(crystal);
}