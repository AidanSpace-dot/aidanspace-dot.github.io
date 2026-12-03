// Variables

//Get spins earned from maze
let spins = Number(localStorage.getItem("spins"));

//Get original phone number
let phoneNumber = localStorage.getItem("phoneNumber");

//Get digit thats being verified
let currentDigit = Number(localStorage.getItem("curentDigit"));

//Get og number entered for that digit
let targetDigit = Number(phoneNumber[currentDigit]);

//Random number for slot machine
let randomNumber = 0;