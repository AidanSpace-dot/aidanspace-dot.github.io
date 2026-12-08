//reset verification for new user
if (window.location.hash === "#new") {

    localStorage.removeItem("phoneNumber");
    localStorage.removeItem("verified1");
    localStorage.removeItem("verified2");
    localStorage.removeItem("verified3");
    localStorage.removeItem("spins");

    window.location.replace("Final_phone.html");
}

//variables

//store users number
let phoneNumber = "";

//get saved number
let savedPhoneNumber = localStorage.getItem("phoneNumber");

//submit button
const submitButton = document.getElementById("submit-phone");

//popup elements
const popup = document.getElementById("phone-popup");
const popupMessage = document.getElementById("popup-message");
const continueButton = document.getElementById("continue-button");

//store selected form
let selectedForm;

//save number
function savePhoneNumber(event) {

    //reset number string
    phoneNumber = "";

    //go through all digits
    for (let i = 1; i <= 10; i++){

        //get each digit
        let digit = document.getElementById("digit" + i).value;

        //make sure box only has 1 number
        if (digit === "" || isNaN(Number(digit)) || digit.trim() === "") {
            event.preventDefault();
            return;
        }

        //add digit to number
        phoneNumber = phoneNumber + digit;

    }

        //save number for casnino
        localStorage.setItem("phoneNumber", phoneNumber);

        //stop page from going to maze
        event.preventDefault();

        //save selected form
        selectedForm = event.currentTarget;

        //display popup
        popupMessage.textContent = "Phone number saved: " + phoneNumber;
        popup.style.display = "block";


}

//conect all verifications
for (let i =1; i <= 3; i++) {

    //get varification button
    let verifyButton = document.getElementById("verify" + i);

    //save number before going to maze
    verifyButton.form.addEventListener("submit", function(event) {

        //save selected verification group
        localStorage.setItem("currentGroup", i);
    
        //save phone number
        savePhoneNumber(event);
    
    });
}

//restore number when returning from casino
if (savedPhoneNumber !== null) {

    //fill all digit
    for ( let i = 1; i <= 10; i++) {
        document.getElementById("digit" + i).value = savedPhoneNumber[i -1];

    }
}

//continue to maze
continueButton.addEventListener("click", function() {

    popup.style.display = "none";
    selectedForm.submit();

});

let verifiedCount = 0;
// check all verify groups
for (let i = 1; i <= 3; i++) {

    let verifyButton = document.getElementById("verify" + i);

    if (localStorage.getItem("verified" + i) === "true") {

        //turn button green
        verifyButton.classList.add("verified");

        //change button text
        verifyButton.textContent = "Verified";

        //lock verified button
        verifyButton.disabled = true;

        //increase verified count
        verifiedCount++;
    }
}
//check if all groups are verified
if (verifiedCount === 3) {
    submitButton.disabled = false;
}

else {
    submitButton.disabled = true;
}

//submit verified phone number
function submitPhoneNumber() {

    if (verifiedCount === 3) {
        window.location.href = "Final_verified.html";
    }
}

//submit when user clicks button
submitButton.addEventListener("click", submitPhoneNumber);



