const calculate = () => {
  const num1 = document.getElementById("num1").value;
  const num2 = document.getElementById("num2").value;
  const operator = document.getElementById("operator").value;
  const result = document.getElementById("result");

  const num1Int = parseFloat(num1);
  const num2Int = parseFloat(num2);

  if (operator === "") {
    result.value = "Invalid operator";
    return;
  }
  const sum = eval(num1Int + operator + num2Int);

  result.value = sum;

  if (result.value === "NaN" || result.value === "Infinity") {
    result.value = "Syntax Error";
  }
};

const clearFields = () => {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("operator").value = "";
  document.getElementById("result").value = "";
};
