// Variables

//Get spins earned from maze
let spins = Number(localStorage.getItem("spins"));

//Get original phone number
let phoneNumber = localStorage.getItem("phoneNumber");

//Get digit thats being verified
let currentDigit = Number(localStorage.getItem("curentDigit"));

//Get og number entered for that digit
// Get original digit if phone number exists
let targetDigit = -1;

if (phoneNumber !== null) {
    targetDigit = Number(phoneNumber[currentDigit]);
}

//Random number for slot machine
let randomNumber = 0;

//Html elements
const targetDisplay = document.getElementById("target-digit");
const spinDisplay = document.getElementById("spins");
const slotNmber = document.getElementById("slot-number");
const spinButton = document.getElementById("spin-button");
const casinoMessage = document.getElementById("casino-message");
const returnButton = document.getElementById("return-button");


//display target digit
targetDisplay.textContent = targetDigit;

//display spins earned from maze
spinDisplay.textContent = spins;

//slot mashine
function spinMashine() {

    //check is user has spins
    if (spins > 0) {

        //Gen a random number 1-10
        randomNumber = Math.floor(Math.random() * 10);

        //gen match on last spin
        if (spins === 1) {
            randomNumber = targetDigit;
        }

        //display random number
        slotNmber.textContent = randomNumber;

        //remove spins
        spins--;

        //update spin counter 
        spinDisplay.textContent = spins;

        //check if number is traget
        if (randomNumber === targetDigit) {

            //display verification message
            casinoMessage.textContent = "Digit Verified";

            //enable return button
            returnButton.disabled = false;
        }

        //if number doesnt match
        else {
            casinoMessage.textContent = "Try Again!"
        }
    }
}
  //spin when user click
  spinButton.addEventListener("click", spinMashine);
  
