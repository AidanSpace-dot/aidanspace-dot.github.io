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
const spinDisplay = document.getElementById("spins");
const popup = document.getElementById("maze-popup");
const popupTitle = document.getElementById("popup-title");
const popupMessage = document.getElementById("popup-message");
const continueButton = document.getElementById("continue-button");

// display popup
function showPopup(title, message) {

    popupTitle.textContent = title;
    popupMessage.textContent = message;
    popup.style.display = "block";
    submitButton.disabled = true;
}
// close popup
continueButton.addEventListener("click", function() {

    popup.style.display = "none";
    submitButton.disabled = false;

});


// check answer 
function checkAnswer() {
    let userAnswer = Number(answer.value);

    // check if user left imput box empty
    // trim removes extra spaces from imput
    if (answer.value.trim() === "") {
        showPopup("Missing Answer", "Please enter an answer.");
    }

    // compare user answer to correct one
    else if (userAnswer === answers[currentQuestion]) {
        

        // Guard rewards
        //check if question is guard question
        if (currentQuestion == 2 || currentQuestion === 5){

            //give user 5 spins
            spins = spins + 5;

            //updtae count on screen
            spinDisplay.textContent = "Spins: " + spins;
        }
            nextQuestion();
    }

    // wrong answer
    else{ 
    
     // stike counter

        // increase strike count
        strike++;

        //update strike counter
        strikeDisplay.textContent = "Strikes: " + strike + " / 3";

        //check if user reach 3 strikes
        if (strike === 3) {
            showPopup("You reached max strikes :( You must restart the mase.");
            resetMaze();

        }

        else {
            showPopup("Incorrect Answer", "Incorrect! Try again.");
            answer.value = "";
        }
    }  
}

submitButton.addEventListener("click",checkAnswer);

// move to next question
function nextQuestion() {

    // increase curent question
    currentQuestion++;
    
    // check if there is more questions
    if (currentQuestion < questions.length) {
        question.textContent = questions[currentQuestion];
        

        // Update checkpoint
        checkpointTitle.textContent = "checkpoint " + (currentQuestion + 1);

        // red dot

        //find next checkpoint
        const nextCheckpoint = document.getElementById("checkpoint" + (currentQuestion + 1));

        // move dot to next spot
        nextCheckpoint.appendChild(player);

        // clear answers
        answer.value = "";
    }

    // all answers done
    else {
        
        //save spins for casino
        // googled ways to store the spins so they stay
        localStorage.setItem("spins", spins);

        //save what digit is being verified
        localStorage.setItem("currentGroup", 1);

        //go to casino
        window.location.href = "Final_casino.html#1";
    }
}


// reset function
function resetMaze() {

    //reset maze variables
    currentQuestion = 0;
    strike = 0;
    spins = 0;

    //display quesion 1
    question.textContent = questions[currentQuestion];

    //reset checkpoint counter
    checkpointTitle.textContent = "Checkpoint 1";

    //reset strike counter
    strikeDisplay.textContent = "Strikes: 0 / 3";
    spinDisplay.textContent = "spins: 0";

    // red dot

    //first checkpoint
    const firstCheckpoint = document.getElementById("checkpoint1");

    //move red dot 
    firstCheckpoint.appendChild(player);

    //clear answer box
    answer.value = "";

}

