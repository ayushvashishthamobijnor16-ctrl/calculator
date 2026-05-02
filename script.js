const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
display.value += value;
}

// Clear display (C button)
function clearDisplay() {
display.value = "";
}

// Delete last character (⌫)
function deleteLast() {
display.value = display.value.slice(0, -1);
}

// Calculate result (= button)
function calculate() {
try {
display.value = eval(display.value);
} catch (error) {
display.value = "Error";
}
}

// Keyboard support
document.addEventListener("keydown", (e) => {
if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
appendValue(e.key);
} else if (e.key === "Enter") {
e.preventDefault();
calculate();
} else if (e.key === "Backspace") {
deleteLast();
} else if (e.key === "Escape") {
clearDisplay();
}
});
