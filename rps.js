function main() {
    let gameActive = false;
    messageAppended = false;
    roundLog = document.querySelector('#round-log');

    const playButton = document.querySelector('#play');
    playButton.addEventListener('click', (e) => {
        gameActive = true;

        if (!messageAppended) {
            msg = document.createElement('p');
            msg.textContent = 'Game Started. Enter how many rounds you would like to play';
            roundLog.appendChild(msg);

            // Creating input
            numRounds = document.createElement('input');
            numRounds.type = 'number';
            numRounds.placeholder = 1;
            roundLog.appendChild(numRounds);

            messageAppended = true;
        }
    });

    // Starting Game Trigger
    let humanScore = 0;
    let cpuScore = 0;
    let gameOver = false;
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
            roundLimit = Number(numRounds.value)
            // pull rps choice from HTML data attribute
            const humanChoice = target.dataset.choice;
            pickMsg = document.createElement('p');
            pickMsg.textContent = "You selected: " + humanChoice;
            roundLog.appendChild(pickMsg);

            cpuChoice = getComputerChoice();
            cpuMsg = document.createElement('p');
            cpuMsg.textContent = "CPU selected: " + cpuChoice;
            roundLog.appendChild(cpuMsg);

            // Playing a round here, and displaying appropriate messages
            roundResult = playRound(humanChoice, getComputerChoice());
            resultMsg = document.createElement('p');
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
                gameOver = true;
                console.log('game over branch activated');
            }
        }
    })

    // Game Finished, display scores
    if (gameOver) {
        displayResult();
    }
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

function displayResult() {
    const resultSection = document.querySelector('#results');
    const myResult = document.createElement("p");
    const cpuResult = document.createElement("p");

    // Removing ui
    const choiceButtons = document.querySelectorAll("[data-choice]");
    choiceButtons.forEach((choice) => {
        choice.remove();
    })

    myResult.textContent = "Your final score: " + "[" + humanScore + "]";
    cpuResult.textContent = "CPU final score: " + "[" + computerScore + "]";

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