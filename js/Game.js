import { Player } from "./Player.js";
import Computer from "./Computer.js";

export class Game {
    constructor() {
        this.player = new Player("Joueur");
        this.computer = new Computer();
        this.rounds = 0;
    }

    determineWinner(playerChoice, computerChoice) {
        if (playerChoice === computerChoice) {
            return "draw";
        }

        if (
            (playerChoice === "pierre" && computerChoice === "ciseaux") ||
            (playerChoice === "feuille" && computerChoice === "pierre") ||
            (playerChoice === "ciseaux" && computerChoice === "feuille")
        ) {
            return "player";
        }

        return "computer";
    }

    playRound(playerChoice) {
        this.player.play(playerChoice);
        this.computer.play();
        this.rounds += 1;

        const winner = this.determineWinner(
            this.player.choice,
            this.computer.choice
        );

        this.updateScore(winner);
        return winner;
    }

    updateScore(winner) {
        if (winner === "player") {
            this.player.incrementScore();
        } else if (winner === "computer") {
            this.computer.incrementScore();
        }
    }

    resetGame() {
        this.player.reset();
        this.computer.reset();
        this.rounds = 0;
    }
}
