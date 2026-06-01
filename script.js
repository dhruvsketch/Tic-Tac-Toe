console.log("Welcoem to Tic-Tac-Toe");

const music = new Audio("manjulika_laugh.mp3");
const audioTurn = new Audio("can-i-get-a-hooyah_!-made-with-Voicemod.mp3");
const gameover = new Audio("mangaletp-funny-laughing-406018.mp3");

let turn = "X"; // Dev = X
let isgameover = false;

// UI elements for Dev vs Bugs theme
const statusEl = document.getElementById('status');
const overlayEl = document.getElementById('overlay');
const overlayTitleEl = document.getElementById('overlayTitle');
const overlaySubEl = document.getElementById('overlaySub');
const overlayCodeEl = document.getElementById('overlayCode');

const setOverlay = ({
    title,
    sub,
    code,
    show
}) => {
    if (!overlayEl) return;
    if (show) {
        overlayTitleEl && (overlayTitleEl.innerText = title);
        overlaySubEl && (overlaySubEl.innerText = sub);
        overlayCodeEl && (overlayCodeEl.innerText = code);
        overlayEl.hidden = false;
    } else {
        overlayEl.hidden = true;
    }
};

const DevIcon = '❰';
const BugIcon = '🐛';

const getCellSymbol = (val) => {
    // Dev uses X, Bugs uses O
    if (val === 'X') return DevIcon;
    if (val === '0') return BugIcon;
    return val;
};


// Autoplay rules in browsers usually block audio unless it's triggered by a click.
// This helper prevents the whole game from breaking if the audio fails.
const safePlay = async (audio) => {
    try {
        audio.pause();
        audio.currentTime = 0;
        await audio.play();
    } catch (e) {
        // ignore audio errors (autoplay restrictions, missing file, etc.)
    }
};

// After win, show a "Success: Code Compiled Successfully!" banner (Success screen)
const showSuccess = () => {
    if (!overlayEl) return;
    setOverlay({
        
        sub: 'Successfully Winn!',
        show: true
    });
};

// Optional: could be used for 404 screen if you later add losing condition
const show404 = () => {
    if (!overlayEl) return;
    setOverlay({
        title: '404',
        sub: 'Error: Buffer not found (mock 404)',
        code: '[system] 🐛',
        show: true
    });
};


const changeTurn = () => {
    return turn === "X" ? "0" : "X";
};

const checkWin = () => {
    let boxtext = document.getElementsByClassName('boxtext');

    let wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    wins.forEach(e => {
        if (
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[0]].innerText !== ""
        ) {
            const winner = boxtext[e[0]].innerText;
            // Dev vs Bugs: only show "X win" or "0 win" after win
            document.querySelector('.info').innerText = (winner === 'X') ? 'X win' : '0 win';
            isgameover = true;


            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "200px";
            safePlay(gameover);
            showSuccess();

        }
    });
};

let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element => {
    let boxtext = element.querySelector('.boxtext');
    element.addEventListener('click', () => {
        if (boxtext.innerText === '') {
            boxtext.innerText = turn;
            turn = changeTurn();

            safePlay(audioTurn);
            checkWin();

            if (!isgameover) {
                document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
            }
        }
    });
});

const resetBtn = document.getElementById('reset');
resetBtn.addEventListener('click', () => {
    let boxtexts = document.querySelectorAll('.boxtext');
    Array.from(boxtexts).forEach(element => {
        element.innerText = "";
    });

    turn = "X";
    isgameover = false;
    document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
});

