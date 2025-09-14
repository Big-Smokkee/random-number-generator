//My way
/*
const generatorButton = document.getElementById("generate-btn");

generatorButton.onclick = function () {
    let randomNumber = Math.ceil(Math.random() * 6);
    document.getElementById("number").textContent = randomNumber;
}
*/

// Bro way
const myButton = document.getElementById("generate-btn");
const myLabel = document.getElementById("number");
const min = 1;
const max = 6;

myButton.onclick = function () {
    // let randomNumber = Math.floor((Math.random()*(max-min))+min);
    let randomNumber = Math.floor(Math.random() * max) + min;
    myLabel.textContent = randomNumber;
}