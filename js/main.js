import { Game } from "./Game.js";
import {
    displayChoices,
    displayResult,
    displayScore,
    resetInterface
} from "./interface.js";

const game = new Game();
const choiceButtons = document.querySelectorAll(".choice-button");
const resetButton = document.querySelector("#resetButton");

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        choiceButtons.forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");

        const playerChoice = button.dataset.choice;
        const winner = game.playRound(playerChoice);

        displayChoices(game.player.choice, game.computer.choice);
        displayResult(winner);
        displayScore(game.player, game.computer, game.rounds);
    });
});

resetButton.addEventListener("click", () => {
    game.resetGame();
    resetInterface();
    displayScore(game.player, game.computer, game.rounds);
});
