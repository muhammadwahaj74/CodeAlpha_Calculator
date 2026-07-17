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
        if (display.value.trim() === "") return;
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

document.addEventListener("keydown", function (event) {

    const key = event.key;

    if (!isNaN(key)) {
        display.value += key;
    }

    if (["+", "-", "*", "/", "%", "."].includes(key)) {
        display.value += key;
    }

    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        event.preventDefault();
        deleteLast();
    }

    if (key === "Escape") {
        clearDisplay();
    }
});