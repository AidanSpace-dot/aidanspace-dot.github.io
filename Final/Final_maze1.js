// variables
let currentQuestion = 0;
let strike = 0;
let spins = 0;

// Math Questions

const questions = [
    "8 + 7 = ?",
    "17 - 7 = ?",
    "24 + 18 = ?",
    "13 + 7 = ?",
    "25 + 5 = ?",
    "6 + 43 = ?",
];

const answers = [15, 10, 42, 20, 30, 49];

// HTML Elemnets 
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const submitButton = document.getElementById("submit-answer");
const checkpointTitle = document.getElementById("checkpoint-title");
const strikeDisplay = document.getElementById("strikes");
const player = document.querySelector(".player");
