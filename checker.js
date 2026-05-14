"Use strict";

// We are using function at the beginning of the code to avoid the program running without it being called
function resultChecker() {
  // only runs when user clicks the button
  let inputValue = document.getElementById("number-input").value;
  let answer = document.getElementById("event-answer");

  if (inputValue === "") {
    answer.textContent = "Please enter a number!";
    answer.style.color = "#e94560";
    answer.style.backgroundColor = "rgba(233, 69, 96, 0.15)";
    answer.style.borderLeft = "4px solid #e94560";

    return;
  }

  
  if (inputValue %2 === 0) {
    answer.textContent = "This is an Even number! 🎉";
    answer.style.color = "#2ecc71";
    answer.style.backgroundColor = "rgba(46, 204, 113, 0.15)";
    answer.style.borderLeft = "4px solid #2ecc71";
  } else {
    answer.textContent = "This is an Odd number!";
    answer.style.color = "rgb(155, 89, 182)";
    answer.style.borderLeft = "4px solid #9b59b6";
    answer.style.backgroundColor = "rgba(155, 89, 182, 0.15)";
  }
}

document.getElementById("checkButton").addEventListener("click", resultChecker);
