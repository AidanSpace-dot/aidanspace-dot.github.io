
//get verified phone number
let phoneNumber = localStorage.getItem("phoneNumber");

//HTML elements
const verifiedNumber = document.getElementById("verified-number");
const restartButton = document.getElementById("restart-button");


//display verified phone number
verifiedNumber.textContent = phoneNumber;



