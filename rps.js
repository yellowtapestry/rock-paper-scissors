function main() {
    let humanScore = 0;
    let computerScore = 0;

    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();

    playRound(humanChoice, computerChoice);
}

function playRound(humanChoice, computerChoice) {
    let hVal = 0;
    let cVal = 0;
    console.log("Playing a round! You picked: " + humanChoice);
    console.log("Computer picked: " + computerChoice);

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
    if (roundDecider === 0) {
        console.log("It's a draw! both players drew " + computerChoice);
    } else if (roundDecider === 1 || roundDecider === -2) {
        console.log("You win! " + humanChoice + " beats " + computerChoice);
    } else if (roundDecider === -1 || roundDecider === 2) {
        console.log("You lose... " + computerChoice + " beats " + humanChoice);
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

function getHumanChoice() {
    let pick = '';
    let choice = prompt('Choose: Rock, Paper, Scissors')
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