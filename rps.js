function main() {
    let gameActive = false;
    let messageAppended = false;
    let numRounds; // default 1
    const roundLog = document.querySelector('#round-log');

    const playButton = document.querySelector('#play');
    playButton.addEventListener('click', (e) => {
        gameActive = true;

        if (!messageAppended) {
            const msg = document.createElement('p');
            msg.textContent = 'Enter how many rounds you would like to play.';
            roundLog.appendChild(msg);

            // Creating input
            numRounds = document.createElement('input');
            numRounds.type = 'number';
            numRounds.min = "1";
            numRounds.step = "1";
            numRounds.value = '1';
            roundLog.appendChild(numRounds);
            messageAppended = true;
        }
    });

    // Starting Game Trigger
    let humanScore = 0;
    let cpuScore = 0;
    let roundsPlayed = 0;

    // Creating input buttons
    const choices = document.querySelector('#choices');
    choices.addEventListener('click', (e) => {
        let target = e.target;
        if (!gameActive) {
            const msg = document.createElement('p');
            msg.textContent = "You must start the game first.";
            roundLog.appendChild(msg);
        }

        if (target.matches('button') && gameActive) {
            const roundLimit = Number(numRounds.value)

            // pull rps choice from HTML data attribute
            const humanChoice = target.dataset.choice;
            const pickMsg = document.createElement('p');
            pickMsg.textContent = "You selected: " + humanChoice;
            roundLog.appendChild(pickMsg);

            const cpuChoice = getComputerChoice();
            const cpuMsg = document.createElement('p');
            cpuMsg.textContent = "CPU selected: " + cpuChoice;
            roundLog.appendChild(cpuMsg);

            // Playing a round here, and displaying appropriate messages
            const roundResult = playRound(humanChoice, cpuChoice);
            const resultMsg = document.createElement('p');
            if (roundResult === 'tie') {
                // do nothing to score if tie
                resultMsg.textContent = "It's a tie! both players drew " + cpuChoice;
            } else if (roundResult === 'win') {
                humanScore += 1;
                resultMsg.textContent = "You win! " + humanChoice + " beats " + cpuChoice;
            } else if (roundResult === 'lose') {
                cpuScore += 1;
                resultMsg.textContent = "You lost... " + cpuChoice + " beats " + humanChoice;
            }
            roundLog.appendChild(resultMsg);
            // Incrementing round counter after round is played
            roundsPlayed += 1;
            if (roundsPlayed >= roundLimit) {
                // Game Finished, display scores
                displayResult(humanScore, cpuScore);
            }
        }
    })
}

function playRound(humanChoice, computerChoice) {
    let hVal = 0;
    let cVal = 0;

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

    const decider = hVal - cVal;
    if (decider === 0) {
        return 'tie'
    } else if (decider === 1 || decider === -2) {
        return 'win'
    } else if (decider === -1 || decider === 2) {
        return 'lose'
    }
}

function displayResult(score, cpuScore) {
    const resultSection = document.querySelector('#results');
    const myResult = document.createElement("p");
    const cpuResult = document.createElement("p");
    myResult.textContent = "Your final score: " + "[" + score + "]";
    cpuResult.textContent = "CPU final score: " + "[" + cpuScore + "]";

    // Removing ui
    const choiceButtons = document.querySelectorAll("[data-choice]");
    choiceButtons.forEach((choice) => {
        choice.remove();
    })

    // Draw
    if (score === cpuScore) {
        const tieMsg = document.createElement("p");
        tieMsg.textContent = "Game Over. It's a tie";
        resultSection.appendChild(tieMsg);
        return;
    }

    if (score > cpuScore) {
        const winMsg = document.createElement("p");
        winMsg.textContent = "Game Over. You Win!";
        resultSection.appendChild(winMsg);
    } else {
        const loseMsg = document.createElement("p");
        loseMsg.textContent = "Game Over. You Lost...";
        resultSection.appendChild(loseMsg);
    }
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

main()