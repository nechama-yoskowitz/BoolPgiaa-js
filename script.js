let numbresToGuess = new Array(4);
let guesses = new Array(4);
let guessesCounter = 0;
random();
const btnGuess = document.getElementById('btnGuess');
btnGuess.addEventListener('click', checIfFull);
const btnNewGame=document.getElementById('btnNewGame');
btnNewGame.addEventListener('click', newGame);

function random() {
    for (var i = 0; i < 4; i++) {
        numbresToGuess[i] = Math.floor(Math.random() * 9) + 1;
    }
    while (!checkDoubleRandom(numbresToGuess)) {
        for (var i = 0; i < 4; i++)
            numbresToGuess[i] = Math.floor(Math.random() * 9) + 1;

    }

}

function newGame()
{
    document.getElementById('results').innerHTML=" ";
    document.getElementById('win').innerHTML=" ";
    document.getElementById('firstNum').value=" ";
    document.getElementById('secondNum').value=" ";
    document.getElementById('thirdNum').value=" ";
    document.getElementById('fourthNum').value=" ";
 for (var i = 0; i < 4; i++)
 {
    numbresToGuess[i]=null;
    guesses[i]=null;
 }
    guessesCounter = 0;
    random();
}

function checkDoubleRandom(numbresToGuess) {

    for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
            if (numbresToGuess[i] == numbresToGuess[j] && j != i)
                return false;

        }
    }
    return true;
}

function checIfFull() {

    if (guessesCounter >= 10)
    {
        alert("המשחק נגמר! לא נורא, נסה שוב");
        return;
    }
    let Isfull = true;
    guesses[0] = document.getElementById('firstNum').value;
    guesses[1] = document.getElementById('secondNum').value;
    guesses[2] = document.getElementById('thirdNum').value;
    guesses[3] = document.getElementById('fourthNum').value;


    for (let i = 0; i < 4; i++) {
        if (!guesses[i]) {
            alert("לא הוכנסו כל המספרים");
            Isfull = false;
            break;
        }

    }
    if (!Isfull)
        return;
    if (!checkDouble()) {
        alert(" אין להכניס מספר פעמיים");
        return;

    }
    guessesCounter++;

    boolPgiaa();
}
function checkDouble() {
    for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
            if (guesses[i] == guesses[j] && i != j)
                return false;
        }

    }
    return true;
}
function boolPgiaa() {
    let bool = 0;
    let pgiaa = 0;
    let fullNum = " ";
    for (let i = 0; i < 4; i++) {
        fullNum += guesses[i];
        if (parseInt(guesses[i]) === numbresToGuess[i])
            bool++;
        else if (numbresToGuess.includes(parseInt(guesses[i])))
            pgiaa++;
    }
    document.getElementById('results').innerHTML += `בול: ${bool}, פגיעה: ${pgiaa},המספרים שנוחשו: ${fullNum}<br>`;
    if (bool == 4)
        document.getElementById('win').innerHTML = `הצלחת לנחש, כל הכבוד`
}




