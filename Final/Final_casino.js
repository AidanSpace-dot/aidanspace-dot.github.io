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

///check if user has spins
if (spins > 0 && targetNumber !== "") {

    //count locked digits
    let lockedCount = 0;

    //go through each digit
    for (let i = 0; i < targetNumber.length; i++) {

        //get current slot
        let slot = document.getElementById("slot" + (i + 1));

        //check if digit is unlocked
        if (lockedDigits[i] === false) {

            //gen a random number 0-9
            randomNumber = Math.floor(Math.random() * 10);

            //match on last spin
            if (spins === 1) {
                randomNumber = Number(targetNumber[i]);
            }

            //display random number
            slot.textContent = randomNumber;
        }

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
  
