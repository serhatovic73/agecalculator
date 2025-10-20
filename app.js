const getButton = document.querySelector("button");

getButton.addEventListener("click", function () {
  const resultDiv = document.querySelector("#result");
  const birthYear = parseInt(document.querySelector("input[name='age']").value);

  if (isNaN(birthYear)) {
    resultDiv.innerHTML = "Please enter a number only";
    return;
  }

  const currentYear = 2025; // istersen bunu new Date().getFullYear() ile otomatik yapabilirsin
  const age = currentYear - birthYear;

  if (age < 0) {
    resultDiv.innerHTML = "Your age cannot be negative";
    return;
  }

  if (age > 110) {
    resultDiv.innerHTML = "This seems unrealistic";
    return;
  }

  resultDiv.innerHTML = `Your age: ${age}`;
});
