function main() {
    let gameActive = false;
    msgLog = document.querySelector('#round-log');

    const playButton = document.querySelector('#play');
    playButton.addEventListener('click', (e) => {
        gameActive = true;

        msg = document.createElement('p');
        msg.textContent = 'Game Started. Scissors...Paper...Rock...';
        msgLog.appendChild(msg);
    });

    // Creating input buttons
    const choices = document.querySelector('#choices');
    choices.addEventListener('click', (e) => {
        let target = e.target;
        if (target.matches('button')) {
            // pull rps choice from HTML data attribute
            const value = target.dataset.choice;
            pickMsg = document.createElement('p');
            pickMsg.textContent = "You selected:" + value;
            msgLog.appendChild(pickMsg);

            playRound(value, getComputerChoice())
        }
    })

    // Starting Game Trigger
    let humanScore = 0;
    let computerScore = 0;

    // Game Finished, display scores
    const resultSection = document.querySelector('results');
    const myResult = document.createElement("p");
    const cpuResult = document.createElement("p");
    myResult.textContent = "Your score: " + "["+ humanScore +"]";
    cpuResult.textContent = "CPU score: " + "["+computerScore +"]";

    // Draw
    if (humanScore === computerScore) {
        const tieMsg = document.createElement("p");
        tieMsg.textContent = "Game Over. It's a tie";
        resultSection.appendChild(tieMsg);
        return;
    }

    if (humanScore > computerScore) {
        const winMsg = document.createElement("p");
        winMsg.textContent = "Game Over. You Win!";
        resultSection.appendChild(winMsg);
    } else {
        const loseMsg = document.createElement("p");
        loseMsg.textContent = "Game Over. You Lost...";
        resultSection.appendChild(loseMsg);
    }
}

function playRound(humanChoice, computerChoice) {
    const roundDiv = document.querySelector('round-log');
    let hVal = 0;
    let cVal = 0;

    const startMsg = document.createElement("p");
    startMsg.textContent ="Playing a round! You picked: " + humanChoice;
    roundDiv.appendChild(startMsg);

    const cpuMsg = document.createElement("p");
    cpuMsg.textContent = "Computer picked: " + computerChoice;
    roundDiv.appendChild(cpuMsg);

    if (humanChoice === 'rock') {
        hVal = 0;
    } else if (humanChoice === 'paper') {
        hVal = 1;
    } else if (humanChoice === 'scissors') {
        hVal = 2;
    }

    if (computerChoice === 'rock') {
        cVal = 0;
    } else if (computerChoice === 'paper') {
        cVal = 1;
    } else if (computerChoice === 'scissors') {
        cVal = 2;
    }
    /*
    Win: rock - scissors: -2
    Win: paper - rock: 1
    Win: scissors - paper: 1

    Lose: rock - paper: -1
    Lose: paper - scissors: -1
    Lose: scissors - rock: 2
     */

    const roundDecider = hVal - cVal;
    const messageNode = document.createElement("p");
    if (roundDecider === 0) {
        messageNode.textContent = "It's a draw! both players drew " + computerChoice;
        return -1
    } else if (roundDecider === 1 || roundDecider === -2) {
        messageNode.textContent = "You win! " + humanChoice + " beats " + computerChoice;
        return 1
    } else if (roundDecider === -1 || roundDecider === 2) {
        messageNode.textContent = "You lose... " + computerChoice + " beats " + humanChoice;
        return 0
    }
    roundLogNode.appendChild(messageNode);
}

function getComputerChoice() {
    let choice = '';
    let randomChoice = Math.floor(Math.random() * 3);

    if (randomChoice === 0) {
        choice = 'rock';
    }
    if (randomChoice === 1) {
        choice = 'paper';
    }
    if (randomChoice === 2) {
        choice = 'scissors';
    }
    return choice;
}

function getHumanChoice(e) {
    let pick = '';
    let choice = e.target;
    choice = choice.toLowerCase();

    if (choice === 'rock') {
        pick = 'rock';
    } else if (choice === 'paper') {
        pick = 'paper';
    } else {
        pick = 'scissors';
    }
    return pick;
}

main()