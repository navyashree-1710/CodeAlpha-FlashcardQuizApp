let flashcards = [
    { question: "What is HTML?", answer: "The structure of web pages." },
    { question: "What is CSS?", answer: "Styles the appearance of pages." },
    { question: "What is JS?",  answer: "Manages behavior of pages." }
];

let current = 0;

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const flipBtn = document.getElementById("flipBtn");

const newQ = document.getElementById("newQuestion");
const newA = document.getElementById("newAnswer");
const addBtn = document.getElementById("addBtn");

// Show a flashcard
function showCard(index) {
    const card = flashcards[index];
    questionEl.textContent = card.question;
    answerEl.textContent = card.answer;
    answerEl.classList.add("hidden");
}
showCard(current);

// Flip card
flipBtn.addEventListener("click", () => {
    answerEl.classList.toggle("hidden");
});

// Next card
nextBtn.addEventListener("click", () => {
    current = (current + 1) % flashcards.length;
    showCard(current);
});

// Prev card
prevBtn.addEventListener("click", () => {
    current = (current - 1 + flashcards.length) % flashcards.length;
    showCard(current);
});

// Add flashcard
addBtn.addEventListener("click", () => {
    const q = newQ.value.trim();
    const a = newA.value.trim();
    if (q && a) {
        flashcards.push({ question: q, answer: a });
        newQ.value = "";
        newA.value = "";
        alert("Flashcard Added!");
    }
});