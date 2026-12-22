const first = document.getElementById("first");
const second = document.getElementById("second");
const calculation = document.getElementById("calculation");
const answer = document.getElementById("answer");

function calculate(operation) {
  if (first.value === "" || second.value === "") {
    calculation.textContent = "Enter both numbers first.";
    answer.textContent = "";
    return;
  }

  const a = Number(first.value);
  const b = Number(second.value);
  let result;
  let sign;

  if (operation === "add") {
    result = a + b;
    sign = "+";
  } else if (operation === "subtract") {
    result = a - b;
    sign = "−";
  } else if (operation === "multiply") {
    result = a * b;
    sign = "×";
  } else if (operation === "divide") {
    if (b === 0) {
      calculation.textContent = "Cannot divide by zero.";
      answer.textContent = "";
      return;
    }
    result = a / b;
    sign = "÷";
  }

  calculation.textContent = a + " " + sign + " " + b;
  answer.textContent = Number.isFinite(result)
    ? Number(result.toPrecision(12))
    : "Result is too large.";
}

document.querySelectorAll("button[data-operation]").forEach(function(button) {
  button.addEventListener("click", function() {
    calculate(button.dataset.operation);
  });
});

function clearResult() {
  calculation.textContent = "Choose an operation.";
  answer.textContent = "";
}

first.addEventListener("input", clearResult);
second.addEventListener("input", clearResult);
