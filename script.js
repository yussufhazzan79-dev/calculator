let display = document.getElementById('display');
let currentInput = '';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

/**
 * Append a number to the display
 */
function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        // Prevent multiple decimal points
        if (num === '.' && currentInput.includes('.')) {
            return;
        }
        currentInput += num;
    }
    updateDisplay();
}

/**
 * Append an operator
 */
function appendOperator(op) {
    if (currentInput === '' && previousInput === '') {
        return;
    }
    
    if (currentInput !== '') {
        if (previousInput !== '' && operator) {
            calculate();
        } else {
            previousInput = currentInput;
        }
        currentInput = '';
    }
    
    operator = op;
    shouldResetDisplay = false;
}

/**
 * Calculate the result
 */
function calculate() {
    if (operator === null || previousInput === '' || currentInput === '') {
        return;
    }
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = current === 0 ? 'Error' : prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }
    
    currentInput = result.toString();
    operator = null;
    previousInput = '';
    shouldResetDisplay = true;
    updateDisplay();
}

/**
 * Clear the display and reset all values
 */
function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

/**
 * Remove the last character
 */
function backspace() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

/**
 * Update the display
 */
function updateDisplay() {
    display.value = currentInput || '0';
}

/**
 * Keyboard support
 */
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    } else if (key === 'Escape') {
        clearDisplay();
    } else if (key === '%') {
        appendOperator('%');
    }
});

// Initialize display
updateDisplay();