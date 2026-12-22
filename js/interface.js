const choiceIcons = {
    pierre: "✊",
    feuille: "✋",
    ciseaux: "✌️"
};

export function displayChoices(playerChoice, computerChoice) {
    const playerChoiceElement = document.querySelector("#playerChoice");
    const computerChoiceElement = document.querySelector("#computerChoice");

    playerChoiceElement.className = "choice-display player";
    computerChoiceElement.className = "choice-display computer";
    playerChoiceElement.innerHTML = `<span class="choice-icon">${choiceIcons[playerChoice]}</span>`;
    computerChoiceElement.innerHTML = `<span class="choice-icon">${choiceIcons[computerChoice]}</span>`;
}

export function displayResult(winner) {
    const resultPanel = document.querySelector("#resultPanel");
    const resultText = document.querySelector("#resultText");

    resultPanel.className = "result-panel";

    if (winner === "player") {
        resultPanel.classList.add("win");
        resultText.textContent = "Vous avez gagné !";
    } else if (winner === "computer") {
        resultPanel.classList.add("lose");
        resultText.textContent = "L'ordinateur gagne.";
    } else {
        resultPanel.classList.add("draw");
        resultText.textContent = "Égalité.";
    }
}

export function displayScore(player, computer, rounds) {
    document.querySelector("#playerScore").textContent = player.score;
    document.querySelector("#computerScore").textContent = computer.score;
    document.querySelector("#roundCount").textContent = rounds;
}

export function resetInterface() {
    const playerChoiceElement = document.querySelector("#playerChoice");
    const computerChoiceElement = document.querySelector("#computerChoice");
    const resultPanel = document.querySelector("#resultPanel");
    const resultText = document.querySelector("#resultText");

    playerChoiceElement.className = "choice-display neutral";
    computerChoiceElement.className = "choice-display neutral";
    playerChoiceElement.innerHTML = '<span class="choice-icon">?</span>';
    computerChoiceElement.innerHTML = '<span class="choice-icon">?</span>';

    resultPanel.className = "result-panel";
    resultText.textContent = "À votre tour !";

    document.querySelectorAll(".choice-button").forEach((button) => {
        button.classList.remove("selected");
    });
}
