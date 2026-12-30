
let totalScore = 0;
let secretNumber = 0;
let clicks = 0;
let clickTimer = null;

function updateScore(points) {
    totalScore += points;

    document.getElementById("score").innerText =
        "Total Score: " + totalScore;
}

function startGame(game) {

    const title = document.getElementById("game-title");
    const content = document.getElementById("game-content");

    if (clickTimer) {
        clearInterval(clickTimer);
        clickTimer = null;
    }

    if (game === "rps") {

        title.innerText = "Rock Paper Scissors";

        content.innerHTML = `
            <p>Choose your option:</p>
            <button onclick="playRPS('Rock')">Rock</button>
            <button onclick="playRPS('Paper')">Paper</button>
            <button onclick="playRPS('Scissors')">Scissors</button>
            <h3 id="result"></h3>
        `;

    }

    else if (game === "guess") {

        secretNumber = Math.floor(Math.random() * 10) + 1;

        title.innerText = "Number Guessing Game";

        content.innerHTML = `
            <p>Guess a number between 1 and 10</p>
            <input type="number" id="guessInput"
                   min="1" max="10">
            <button onclick="checkGuess()">Submit</button>
            <h3 id="result"></h3>
        `;

    }

    else if (game === "click") {

        clicks = 0;

        title.innerText = "Click Challenge";

        content.innerHTML = `
            <p>Click the button as many times as possible
               in 10 seconds!</p>
            <h2 id="timer">10</h2>
            <button id="clickButton"
                    onclick="countClick()">
                Click Me!
            </button>
            <h3 id="result">Clicks: 0</h3>
        `;

        let time = 10;

        const timerDisplay = document.getElementById("timer");

        document.getElementById("clickButton").disabled = false;

        clickTimer = setInterval(() => {

            time--;
            timerDisplay.innerText = time;

            if (time <= 0) {

                clearInterval(clickTimer);
                clickTimer = null;

                document.getElementById("clickButton").disabled = true;

                document.getElementById("result").innerText =
                    "Game Over! Your clicks: " + clicks;

                updateScore(clicks);

            }

        }, 1000);

    }
}

function playRPS(userChoice) {

    const choices = ["Rock", "Paper", "Scissors"];

    const computerChoice =
        choices[Math.floor(Math.random() * 3)];

    let message = "";

    if (userChoice === computerChoice) {

        message = "Draw!";

    }

    else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {

        message = "You Win!";
        updateScore(10);

    }

    else {

        message = "Computer Wins!";

    }

    document.getElementById("result").innerText =
        message + " Computer chose " + computerChoice;
}

function checkGuess() {

    const guess = Number(
        document.getElementById("guessInput").value
    );

    const result = document.getElementById("result");

    if (!Number.isInteger(guess) || guess < 1 || guess > 10) {

        result.innerText = "Enter a number between 1 and 10!";
        return;

    }

    if (guess === secretNumber) {

        result.innerText = "Correct! You earned 20 points!";
        updateScore(20);

    }

    else if (guess < secretNumber) {

        result.innerText = "Too Low! Try Again.";

    }

    else {

        result.innerText = "Too High! Try Again.";

    }
}

function countClick() {

    clicks++;

    document.getElementById("result").innerText =
        "Clicks: " + clicks;

}
