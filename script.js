const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value
            .replace(/÷/g, "/")
            .replace(/×/g, "*");

        display.value = eval(expression);
    } catch {
        display.value = "Error";
    }
}

function factorial(n) {
    if (n < 0) return "Error";
    if (n === 0 || n === 1) return 1;

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

function calculateFunction(func) {

    let value = parseFloat(display.value);

    if (isNaN(value)) {
        display.value = "Error";
        return;
    }

    switch (func) {

        case "sin":
            display.value = Math.sin(value * Math.PI / 180);
            break;

        case "cos":
            display.value = Math.cos(value * Math.PI / 180);
            break;

        case "tan":
            display.value = Math.tan(value * Math.PI / 180);
            break;

        case "log":
            display.value = Math.log10(value);
            break;

        case "ln":
            display.value = Math.log(value);
            break;

        case "sqrt":
            display.value = value >= 0 ? Math.sqrt(value) : "Error";
            break;

        case "cubeRoot":
            display.value = Math.cbrt(value);
            break;

        case "square":
            display.value = Math.pow(value, 2);
            break;

        case "cube":
            display.value = Math.pow(value, 3);
            break;

        case "inverse":
            display.value = value !== 0 ? 1 / value : "Error";
            break;

        case "factorial":
            display.value = factorial(value);
            break;

        default:
            display.value = "Error";
    }
}

document.addEventListener("keydown", function (event) {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%" ||
        key === "(" ||
        key === ")"
    ) {
        display.value += key;
    }

    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }
});