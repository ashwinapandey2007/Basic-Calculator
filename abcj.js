let firstNumber = null;
let operator = null;

function display(c) {
    let input = document.getElementById("text");
    if (input.value === "0") {
        input.value = c;
    } else {
        input.value += c;
    }
}

function clearInput() {
    document.getElementById("text").value = " ";
    firstNumber = null;
    operator = null;
}

function toggleSign() {
    let input = document.getElementById("text");
    if (input.value.startsWith('-')) {
        input.value = input.value.slice(1);
    } else if (input.value !== "0") {
        input.value = '-' + input.value;
    }
}

function setOperator(op) {
    firstNumber = document.getElementById("text").value;
    operator = op;
    document.getElementById("text").value = "0";
}

function calculateResult() {
    let secondNumber = document.getElementById("text").value;

    let a = parseFloat(firstNumber);
    let b = parseFloat(secondNumber);
    let result;

    switch(operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': result = a / b; break;
        case '%': result = a % b; break;
        default: result = "ERROR";
    }

    document.getElementById("text").value = result;
    firstNumber = null;
    operator = null;
}
