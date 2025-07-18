let counter = 0;
let increase, reset, decrease;
let counterValue;

counterValue = document.getElementById("counterValue").innerText = `${counter}`;

increase = document.getElementById("increase");
reset = document.getElementById("reset");
decrease = document.getElementById("decrease");


increase.addEventListener("click", function () {
    counter++;
    counterValue = document.getElementById("counterValue").innerText = `${counter}`;
})

decrease.addEventListener("click", function () {
    counter--;
    counterValue = document.getElementById("counterValue").innerText = `${counter}`;
})
reset.addEventListener("click", function () {
    counter = 0;
    counterValue = document.getElementById("counterValue").innerText = `${counter}`;
})
