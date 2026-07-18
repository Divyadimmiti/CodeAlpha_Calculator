const display = document.getElementById("display");

// Display లో value add చేయడానికి
function appendValue(value) {
    display.value += value;
}

// Display clear చేయడానికి
function clearDisplay() {
    display.value = "";
}

// Last character delete చేయడానికి
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculation చేయడానికి
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard Support (Bonus)
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        appendValue(key);
    } else if (key === "Enter") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearDisplay();
    }
});