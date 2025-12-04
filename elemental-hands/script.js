let playerScore = 0;
let cpuScore = 0;

const playerHand = document.getElementById('player-hand');
const cpuHand = document.getElementById('cpu-hand');
const playerScoreEl = document.getElementById('player-score');
const cpuScoreEl = document.getElementById('cpu-score');
const statusText = document.getElementById('status-text');

const choices = {
    rock: { emoji: "🪨", beats: "scissors", name: "EARTH" },
    paper: { emoji: "💧", beats: "rock", name: "WATER" },
    scissors: { emoji: "🔥", beats: "paper", name: "FIRE" }
};

function getComputerChoice() {
    const keys = Object.keys(choices);
    const randomIndex = Math.floor(Math.random() * keys.length);
    return keys[randomIndex];
}

function determineWinner(playerChoice, cpuChoice) {
    if (playerChoice === cpuChoice) return 'draw';
    if (choices[playerChoice].beats === cpuChoice) return 'player';
    return 'cpu';
}

function playGame(playerChoice) {
    // Reset to "waiting" fist
    playerHand.textContent = "✊";
    cpuHand.textContent = "✊";
    statusText.textContent = "Summoning elements...";
    statusText.className = "status-message";

    // Add Shake
    playerHand.classList.add('shake');
    cpuHand.classList.add('shake');

    setTimeout(() => {
        playerHand.classList.remove('shake');
        cpuHand.classList.remove('shake');

        const cpuChoice = getComputerChoice();
        const result = determineWinner(playerChoice, cpuChoice);

        playerHand.textContent = choices[playerChoice].emoji;
        cpuHand.textContent = choices[cpuChoice].emoji;

        if (result === 'player') {
            playerScore++;
            statusText.textContent = "VICTORY! " + choices[playerChoice].name + " beats " + choices[cpuChoice].name;
            statusText.className = "status-message winner-text";
        } else if (result === 'cpu') {
            cpuScore++;
            statusText.textContent = "DEFEAT! " + choices[cpuChoice].name + " beats " + choices[playerChoice].name;
            statusText.className = "status-message loser-text";
        } else {
            statusText.textContent = "DRAW! Elements Neutralized.";
        }

        playerScoreEl.textContent = playerScore;
        cpuScoreEl.textContent = cpuScore;
    }, 500);
}
