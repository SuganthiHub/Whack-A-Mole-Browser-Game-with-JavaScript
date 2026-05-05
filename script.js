function main()  {
    function showScreen(screenName)    {
        const startScreen = document.querySelector('#start-screen');
        const playScreen = document.querySelector('#play-screen');
        const endScreen = document.querySelector('#end-screen');
        startScreen.classList.add('hidden');
        playScreen.classList.add('hidden');
        endScreen.classList.add('hidden');
        if (screenName === 'start')    {
            startScreen.classList.remove('hidden');
        }
        else if (screenName === 'play')    {
            playScreen.classList.remove('hidden');
        }
        else if (screenName === 'end')    {
            endScreen.classList.remove('hidden');
        }
    }
    let moleInterval;
    let timeLeft = 30;
    let timerInterval;
    const timerDisplay = document.querySelector('#timer-value');
    const startButton = document.querySelector('#start-button');
    startButton.addEventListener('click', function()    {
        showScreen('play');
        moleInterval = setInterval(spawnMole, 1000);
        timerInterval = setInterval(countdown, 1000);
    }
);
function countdown()    {
    timeLeft = timeLeft - 1;
    timerDisplay.textContent = timeLeft;
    if (timeLeft <= 0)    {
        endGame();
    }
}
function endGame()    {
    clearInterval(moleInterval);
    clearInterval(timerInterval);
    const finalScoreDisplay = document.querySelector('#final-score-value');
    finalScoreDisplay.textContent = score;
    showScreen('end');
}
let score = 0;
const scoreDisplay = document.querySelector('#score-value');
const gameBoard = document.querySelector('#game-board');
for (let i = 0;
i < 9;
i++)    {
    const hole = document.createElement('div');
    hole.classList.add('hole');
    const mole = document.createElement('div');
    mole.classList.add('mole');
    mole.addEventListener('click', function(event)    {
        const hole = event.currentTarget.parentElement;
        hole.classList.remove('active');
        score = score + 1;
        scoreDisplay.textContent = score;
    }
);
hole.appendChild(mole);
gameBoard.appendChild(hole);
}
const holes = document.querySelectorAll('.hole');
function getRandomHole()    {
    let hole;
    do    {
        const randomIndex = Math.floor(Math.random() * holes.length);
        hole = holes[
            randomIndex
        ];
    }
    while (hole.classList.contains('active'));
    return hole;
}
function spawnMole()    {
    const hole = getRandomHole();
    hole.classList.add('active');
    setTimeout(function()    {
        hole.classList.remove('active');
    }
    , 800);
}
}
main();

function main()  {
    function showScreen(screenName)    {
        const startScreen = document.querySelector('#start-screen');
        const playScreen = document.querySelector('#play-screen');
        const endScreen = document.querySelector('#end-screen');
        startScreen.classList.add('hidden');
        playScreen.classList.add('hidden');
        endScreen.classList.add('hidden');
        if (screenName === 'start')    {
            startScreen.classList.remove('hidden');
        }
        else if (screenName === 'play')    {
            playScreen.classList.remove('hidden');
        }
        else if (screenName === 'end')    {
            endScreen.classList.remove('hidden');
        }
    }
    let moleInterval;
    const startButton = document.querySelector('#start-button');
    startButton.addEventListener('click', function()    {
        showScreen('play');
        moleInterval = setInterval(spawnMole, 1000);
    }
);
let score = 0;
const scoreDisplay = document.querySelector('#score-value');
const gameBoard = document.querySelector('#game-board');
for (let i = 0;
i < 9;
i++)    {
    const hole = document.createElement('div');
    hole.classList.add('hole');
    const mole = document.createElement('div');
    mole.classList.add('mole');
    mole.addEventListener('click', function(event)    {
        const hole = event.currentTarget.parentElement;
        hole.classList.remove('active');
        score = score + 1;
        scoreDisplay.textContent = score;
    }
);
hole.appendChild(mole);
gameBoard.appendChild(hole);
}
const holes = document.querySelectorAll('.hole');
function getRandomHole()    {
    let hole;
    do    {
        const randomIndex = Math.floor(Math.random() * holes.length);
        hole = holes[
            randomIndex
        ];
    }
    while (hole.classList.contains('active'));
    return hole;
}
function spawnMole()    {
    const hole = getRandomHole();
    hole.classList.add('active');
    setTimeout(function()    {
        hole.classList.remove('active');
    }
    , 800);
}
}
main();

