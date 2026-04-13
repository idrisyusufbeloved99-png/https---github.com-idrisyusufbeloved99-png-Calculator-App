// let one = document.querySelector("#one");
// let two = document.querySelector("#two");
// let three = document.querySelector("#three");
// let four = document.querySelector("#four");
// let five = document.querySelector("#five");
// let six = document.querySelector("#six");
// let seven = document.querySelector("#seven");
// let eight = document.querySelector("#eight");
// let nine = document.querySelector("#nine");
// let zero = document.querySelector("#zero");

let display = document.querySelector("#display");
let buttons = document.querySelectorAll("#btn");

// let plus = document.querySelector("#plus");
// let minus = document.querySelector("#minus");
// let divide = document.querySelector("#divide");
// let times = document.querySelector("#times");
// let modules = document.querySelector("#modules");
let deleteBtn = document.querySelector("#delete");
let equalTo = document.querySelector("#equalTo");
let reset = document.querySelector("#reset");

buttons.forEach((btn) => {
    btn.addEventListener("click" , (e) => {
        display.textContent += e.target.value
    });
});

equalTo.addEventListener("click", () => {
    display.textContent = eval(display.textContent);
});

reset.addEventListener("click", () => {
    display.textContent = "";
});

deleteBtn.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0 , -1)
});
