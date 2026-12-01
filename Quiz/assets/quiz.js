(() => {
  const quiz = document.querySelector(".quiz-wrap");
  const choiceButtons = document.querySelectorAll(".choice-btn");
  const checkBtn = document.getElementById("checkBtn");
  const message = document.getElementById("message");
  const explanationBox = document.getElementById("explanationBox");
  document.getElementById("revealedLetter").textContent = quiz.dataset.letter;
  const correctAnswers = quiz.dataset.answers.split(",").map(Number);
  const multiple = quiz.dataset.mode === "multiple";
  const acceptAny = quiz.dataset.mode === "any";
  let selectedAnswers = [];
  let solved = false;

  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (solved) return;
      const index = Number(button.dataset.index);

      if (multiple) {
        if (selectedAnswers.includes(index)) {
          selectedAnswers = selectedAnswers.filter((answer) => answer !== index);
          button.classList.remove("selected");
        } else {
          selectedAnswers.push(index);
          button.classList.add("selected");
        }
      } else {
        choiceButtons.forEach((choice) => choice.classList.remove("selected"));
        selectedAnswers = [index];
        button.classList.add("selected");
      }
    });
  });

  checkBtn.addEventListener("click", () => {
    if (solved) return;

    if (selectedAnswers.length === 0) {
      message.textContent = "선지를 먼저 선택하세요.";
      message.className = "message wrong";
      explanationBox.style.display = "none";
      return;
    }

    const isCorrect = acceptAny || (
      selectedAnswers.length === correctAnswers.length &&
      correctAnswers.every((answer) => selectedAnswers.includes(answer))
    );

    if (isCorrect) {
      message.textContent = "정답입니다!";
      message.className = "message correct";
      explanationBox.style.display = "block";
      solved = true;

      choiceButtons.forEach((button) => {
        button.disabled = true;
        button.style.cursor = "default";
      });
      checkBtn.textContent = "정답 확인 완료";
      checkBtn.disabled = true;
      checkBtn.style.opacity = "0.7";
      checkBtn.style.cursor = "default";
    } else {
      message.textContent = "오답입니다!";
      message.className = "message wrong";
      explanationBox.style.display = "none";
    }
  });
})();
