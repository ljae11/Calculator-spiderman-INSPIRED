const expressionDiv = document.getElementById("expression");
const resultDiv = document.getElementById("result");

let currentInput = "";

function lastIsOperator() {
    return /[+\-*/%]$/.test(currentInput);
}

function press(value) {
    const operators = ['+', '-', '*', '/', '%'];

    if (operators.includes(value)) {
        if (currentInput === "") return; 
        if (lastIsOperator()) {
            currentInput = currentInput.slice(0, -1) + value;
        } else {
            currentInput += value;
        }
    } else {
        currentInput += value;
    }

    resultDiv.textContent = currentInput || "0";
}

function clearDisplay() {
    if(currentInput.length <= 1) {
        currentInput = "";
        resultDiv.textContent = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
        resultDiv.textContent = currentInput || "0";
    }
}

function allClear() {
    currentInput = "";
    expressionDiv.textContent = "";
    resultDiv.textContent = "0";
}

function compute() {
    try {
        let expr = currentInput.replace(/÷/g,'/').replace(/×/g,'*');
        if(expr.includes('%')) expr = expr.replace('%','/100');
        const res = eval(expr);
        expressionDiv.textContent = currentInput;
        resultDiv.textContent = res;
        currentInput = res.toString();
    } catch {
        expressionDiv.textContent = "";
        resultDiv.textContent = "Error";
        resultDiv.classList.add("error");
        currentInput = "";
        setTimeout(() => {
            resultDiv.classList.remove("error");
            resultDiv.textContent = "0"; 
        }, 500); 
    }
}

document.addEventListener("keydown", (e) => {
    const allowedKeys = "0123456789+-*/.%()";
    if (allowedKeys.includes(e.key)) press(e.key);
    else if (e.key === "Enter") compute();
    else if (e.key === "Backspace") clearDisplay();
    else if (e.key.toLowerCase() === "c") allClear();
});