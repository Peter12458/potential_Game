'use strict';

// select element
const player0El = document.querySelector(".player--0");
const player1El = document.querySelector(".player--1");
const score0El = document.getElementById("score--0");
const current0El = document.getElementById("current--0");
const current1El = document.getElementById("current--1");
const score1El = document.querySelector("#score--1");
const diceEl = document.querySelector(".dice");
const btnNew = document.querySelector(".btn--new");
const btnRoll = document.querySelector(".btn--roll");
const btnHold = document.querySelector(".btn--hold");

let score, currentScore, activePlayer, playing;
// starting condition
const init = function () {
    score = [0, 0];
    currentScore = 0;
    activePlayer = 0;
    playing = true;

    score0El.textContent = 0;
    score1El.textContent = 0;
    current0El.textContent = 0;
    current1El.textContent = 0;

    diceEl.classList.add("hidden");
    player0El.classList.remove("player--winner");
    player1El.classList.remove("player--winner");
    player0El.classList.add("player--active");
    player1El.classList.remove("player--active");
};

init();

const switchPlayer = function () {
    document.getElementById(`current--${activePlayer}`).textContent = 0;
    activePlayer = activePlayer === 0 ? 1 : 0;
    player0El.classList.toggle("player--active");
    player1El.classList.toggle("player--active");
}

// rolling dice functionality
btnRoll.addEventListener('click', function () {
    // Generate a random dice
    if (playing) {
        const dice = Math.trunc(Math.random() * 6) + 1;
        console.log("dice");
        // displace the dice 
        diceEl.classList.remove("hidden");
        diceEl.src = `dice-${dice}.png`;
        // check for rolled 1: 
        if (dice !== 1) {
            // Add dice to current score
            currentScore = currentScore + dice; // or currentScore += dice
            document.getElementById(`current--${activePlayer}`).textContent = currentScore;
            //current0El.textContent = currentScore;
        } else {
            // if true switch to next player 
            switchPlayer();
        }
    }

});

btnHold.addEventListener("click", function () {
    if (playing) {
        // 1. add current score to active player score
        score[activePlayer] += currentScore;
        //score[1] = score[1] + currentScore;
        document.getElementById(`score--${activePlayer}`).textContent = score[activePlayer];
        // 2. check if player score is >=100
        if (score[activePlayer] >= 100) {
            // 3. finish the game
            playing = false;
            diceEl.classList.add("hidden");
            document.querySelector(`.player--${activePlayer}`).classList.add("player--winner");
            document.querySelector(`.player--${activePlayer}`).classList.remove("player--active");

        } else {
            // 4. switch to the next player
            switchPlayer();
        }
    }

});

//reset the game logic
btnNew.addEventListener("click", init);