
function getValues() {
    let num1 = parseFloat(document.getElementById("text1").value);
    let num2 = parseFloat(document.getElementById("text2").value);
    return { num1, num2 };
}

function showResult(result) {
    document.getElementById("result").textContent = "Result: " + result;
}

function add() {
    let { num1, num2 } = getValues();
    showResult(num1 + num2);
}

function subtract() {
    let { num1, num2 } = getValues();
    showResult(num1 - num2);
}

function multiply() {
    let { num1, num2 } = getValues();
    showResult(num1 * num2);
}

function divide() {
    let { num1, num2 } = getValues();
    if (num2 === 0) {
        alert("Error: Division by zero is not allowed!");
    } else {
        showResult(num1 / num2);
    }
}

function square() {
    let { num1 } = getValues();
    showResult(num1 * num1);
}

function cube() {
    let { num1 } = getValues();
    showResult(num1 * num1 * num1);
}

document.addEventListener("DOMContentLoaded", function () {
    let buttons = document.querySelectorAll("#btn button");

    buttons[0].addEventListener("click", add);        
    buttons[1].addEventListener("click", subtract);   
    buttons[2].addEventListener("click", multiply);   
    buttons[3].addEventListener("click", divide);    
    buttons[4].addEventListener("click", square);     
    buttons[5].addEventListener("click", cube);       
});
