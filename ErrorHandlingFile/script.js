function calculate() {
    try {
        let num1 = parseFloat(document.getElementById("num1").value);
        let num2 = parseFloat(document.getElementById("num2").value);
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error("Invalid number input!");
        }
        if (num2 === 0) {
            throw new Error("Cannot divide by zero!");
        }

        document.getElementById("result").innerText = `Result: ${num1 / num2}`;
    } catch (error) {
        document.getElementById("result").innerText = `Error: ${error.message}`;
    }
} 