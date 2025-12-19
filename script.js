const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    if (value === "C") {
      expression = "";
      display.value = "";
      return;
    }

    if (value === "=") {
      try {
        const result = evaluateExpression(expression);
        display.value = result;
        expression = result.toString();
      } catch {
        display.value = "Error";
        expression = "";
      }
      return;
    }

    handleInput(value);
  });
});

function handleInput(value) {
  switch (value) {
    case "sin":
      expression += "Math.sin(";
      break;
    case "cos":
      expression += "Math.cos(";
      break;
    case "tan":
      expression += "Math.tan(";
      break;
    case "log":
      expression += "Math.log10(";
      break;
    case "ln":
      expression += "Math.log(";
      break;
    case "√":
      expression += "Math.sqrt(";
      break;
    case "π":
      expression += "Math.PI";
      break;
    case "x²":
      expression += "**2";
      break;
    default:
      expression += value;
  }

  display.value = expression;
}

function evaluateExpression(expr) {
  const sanitized = expr
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");

  return Function(`"use strict"; return (${sanitized})`)();
}

document.addEventListener("keydown", (e) => {
    const key = e.key;
  
    if ((key >= "0" && key <= "9") || "+-*/().".includes(key)) {
      expression += key;
      display.value = expression;
    }
  
    if (key === "Enter") {
      try {
        const result = evaluateExpression(expression);
        display.value = result;
        expression = result.toString();
      } catch {
        display.value = "Error";
        expression = "";
      }
    }
  
    if (key === "Backspace") {
      expression = expression.slice(0, -1);
      display.value = expression;
    }
  
    if (key === "Escape") {
      expression = "";
      display.value = "";
    }
  });
  