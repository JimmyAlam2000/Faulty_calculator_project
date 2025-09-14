const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operatorInput = document.getElementById('operator');
const resultDiv = document.getElementById('result');
const calcBtn = document.getElementById('calcBtn');

calcBtn.addEventListener('click', () => {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);
    const operator = operatorInput.value;
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        resultDiv.innerText = "⚠️ Please enter valid numbers!";
        return;
    }

    // 10% chance faulty
    const faulty = Math.random() < 0.1;

    if (faulty) {
        switch(operator) {
            case '+': result = num1 - num2; break;
            case '-': result = num1 / num2; break;
            case '*': result = num1 + num2; break;
            case '/': result = Math.pow(num1, num2); break;
        }
    } else {
        switch(operator) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/': result = num1 / num2; break;
        }
    }

    resultDiv.innerText = `Result: ${result}`;
});
