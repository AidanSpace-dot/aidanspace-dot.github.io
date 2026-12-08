// Variables

//Get spins earned from maze
let spins = Number(localStorage.getItem("spins"));

//Get original phone number
let phoneNumber = localStorage.getItem("phoneNumber");

//Get group thats being verified
let currentGroup = Number(localStorage.getItem("currentGroup"));

//Get original numbers for the group
let targetNumber = "";

//Check which group is being verified
if (phoneNumber !== null && phoneNumber.length === 10) {

    //Area code
    if (currentGroup === 1) {
        targetNumber = phoneNumber.substring(0, 3);
    }

    //Prefix
    else if (currentGroup === 2) {
        targetNumber = phoneNumber.substring(3, 6);
    }

    //Line number
    else if (currentGroup === 3) {
        targetNumber = phoneNumber.substring(6, 10);
    }
}

//Keep track of locked digits
let lockedDigits = [false, false, false, false];

//Random number for slot machine
let randomNumber = 0;

//Html elements
const targetDisplay = document.getElementById("target-digit");
const spinDisplay = document.getElementById("spins");
const groupDisplay = document.getElementById("verification-group");
const slot4 = document.getElementById("slot4");
const spinButton = document.getElementById("spin-button");
const casinoMessage = document.getElementById("casino-message");
const returnButton = document.getElementById("return-button");


//display target number
targetDisplay.textContent = targetNumber;

//display area code
if (currentGroup === 1) {
    groupDisplay.textContent = "Verifying: Area Code";
    slot4.style.display = "none";
}

//display prefix
else if (currentGroup === 2) {
    groupDisplay.textContent = "Verifying: Prefix";
    slot4.style.display = "none";
}

//display line number
else if (currentGroup === 3) {
    groupDisplay.textContent = "Verifying: Line Number";
    slot4.style.display = "flex";
}

//display spins earned from maze
spinDisplay.textContent = spins;

