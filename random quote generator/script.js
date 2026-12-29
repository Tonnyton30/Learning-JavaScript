// ===== JavaScript: ang nagpapagana =====

// Listahan ng quotes. Puwede kang magdagdag dito.
const quotes = [
  { text: "Kung may tiyaga, may nilaga.", author: "Salawikain", lang: "tl" },
  { text: "Habang may buhay, may pag-asa.", author: "Salawikain", lang: "tl" },
  { text: "Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan.", author: "Salawikain", lang: "tl" },
  { text: "Nasa Diyos ang awa, nasa tao ang gawa.", author: "Salawikain", lang: "tl" },
  { text: "Daig ng maagap ang masipag.", author: "Salawikain", lang: "tl" },
  { text: "Kapag may isinuksok, may madudukot.", author: "Salawikain", lang: "tl" },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu", lang: "en" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin", lang: "en" },
  { text: "Little strokes fell great oaks.", author: "Benjamin Franklin", lang: "en" },
  { text: "To thine own self be true.", author: "William Shakespeare", lang: "en" },
  { text: "Action is eloquence.", author: "William Shakespeare", lang: "en" },
  { text: "No act of kindness, no matter how small, is ever wasted.", author: "Aesop", lang: "en" }
];

const quoteBox = document.getElementById("quoteBox");
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const statusEl = document.getElementById("status");
const filterButtons = document.querySelectorAll(".filters button");

let category = "all";
let current = null;
let timer;

// Pumili ng random na quote na iba sa kasalukuyan
function pickQuote() {
  const list = quotes.filter(q => category === "all" || q.lang === category);
  const choices = list.filter(q => q !== current);
  return choices[Math.floor(Math.random() * choices.length)];
}

// Ipakita ang quote na may fade effect
function showQuote() {
  current = pickQuote();
  statusEl.textContent = "";
  quoteBox.classList.add("fade");

  clearTimeout(timer);
  timer = setTimeout(() => {
    quoteEl.textContent = `“${current.text}”`;
    authorEl.textContent = `— ${current.author}`;
    quoteBox.classList.remove("fade");
  }, 300);
}

// Kopyahin ang quote sa clipboard
async function copyQuote() {
  try {
    await navigator.clipboard.writeText(`"${current.text}" — ${current.author}`);
    statusEl.textContent = "Nakopya na!";
  } catch (error) {
    statusEl.textContent = "Hindi makopya rito. I-highlight na lang ang quote.";
  }
}

// Mga event
document.getElementById("newBtn").addEventListener("click", showQuote);
document.getElementById("copyBtn").addEventListener("click", copyQuote);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    category = button.dataset.category;
    showQuote();
  });
});

// Unang quote pagbukas ng page
showQuote();
