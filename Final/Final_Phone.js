//variables

//store users number
let phoneNumber = "";

//get saved number
let savedPhoneNumber = localStorage.getItem("phoneNumber");

//submit button
const submitButton = document.getElementById("submit-phone");

//save number
function savedPhoneNumber(event){

    //reset number string
    phoneNumber = "";

    //go through all digits
    for (let i = 1; i <= 10; i++){

        //get each digit
        let digit = document.getElementById("digit" + i).value;

        //make sure box only has 1 number
        let (digit === "" || isNaN(Number(digit)) || digit.trim() === "") {
            event.preventdefault();
            return;
        }

        //add digit to number
        phoneNumber = phoneNumber + digit;

    }

    //save number for casnino
    localStorage.setItem("phoneNumber", phoneNumber);

}
