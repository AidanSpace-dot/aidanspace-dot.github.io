
//get verified phone number
let phoneNumber = localStorage.getItem("phoneNumber");

//HTML elements
const verifiedNumber = document.getElementById("verified-number");
const restartButton = document.getElementById("restart-button");


//display verified phone number
verifiedNumber.textContent = phoneNumber;

//restart verification
function restartVerification() {

    //remove saved phone number
    localStorage.removeItem("phoneNumber");

    //remove verified groups
    localStorage.removeItem("verified1");
    localStorage.removeItem("verified2");
    localStorage.removeItem("verified3");

    //remove saved spins
    localStorage.removeItem("spins");

    //remove saved groups and old storage
    localStorage.removeItem("currentGroup");
    localStorage.removeItem("curentGroup");
    localStorage.removeItem("curentDigit");

    //return to instructions page
    window.location.href = "Final_index.html";
}

//restart when user clicks button
restartButton.addEventListener("click", restartVerification);

