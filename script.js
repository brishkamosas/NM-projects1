document.getElementById("submit").addEventListener("click", function() {
  let score = 0;
  const answers = {
    q1: "A",
    q2: "B",
    q3: "A"
  };

  for (let key in answers) {
    const selected = document.querySelector(input[name=${key}]:checked);
    if (selected && selected.value === answers[key]) {
      score++;
    }
  }

  const result = document.getElementById("result");
  result.textContent = You scored ${score} out of ${Object.keys(answers).length}!;
});