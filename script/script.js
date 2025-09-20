let turnStatus = document.getElementById('status');
let cells = document.querySelectorAll('.cell');
let startBtn = document.getElementById('start-btn');
let resetBtn = document.getElementById('reset-btn');

let isStarted = false;
let turn = 1;

startBtn.addEventListener('mousedown', () => {
    if (isStarted) return;
    isStarted = true;
    turnStatus.textContent = 'Player ' + turn + ' turn';
});
resetBtn.addEventListener('mousedown', () => {
    for (let cell of cells) {
        cell.innerHTML = '';
        cell.classList.remove('cross');
        cell.classList.remove('circle');
    }
    turnStatus.textContent = '';
    turn = 1;
    isStarted = false;
});

for (let cell of cells) {
    cell.addEventListener('mousedown', markingHandler);
}

function markingHandler(event) {
    if (!isStarted) return;
    if (turn === 1) {
        event.target.innerHTML = '<img src="../img/Cross.png" class="img"></img>';
        event.target.classList.add('cross');        
        if(isWin()) {
            turnStatus.textContent = 'Player 1 winnnnnn';
            isStarted = false;
            return;
        }
        turn = 2;
        turnStatus.textContent = 'Player ' + turn + ' turn';
        return;
    } else {
        event.target.innerHTML = '<img src="../img/Circle.png" class="img"></img>';
        event.target.classList.add('circle');
        if (isWin()) {
            turnStatus.textContent = 'Player 2 winnnnn';
            isStarted = false;
            return;
        }
        turn = 1;
        turnStatus.textContent = 'Player ' + turn + ' turn';
        return;
    }
}

function isWin() {
    // rows
    if (rowChecker(0)) return true;
    if (rowChecker(3)) return true;
    if (rowChecker(6)) return true;

    // columns
    if (columnChecker(0)) return true;
    if (columnChecker(1)) return true;
    if (columnChecker(2)) return true;

    // diagonal
    if (diagonalChecker()) return true;
}

function rowChecker(index) {
    let test = '';
    for (let i = index; i < (index + 3); i++) {
        if (cells[i].classList.contains('cross')) {
            test += '1';
        } else if (cells[i].classList.contains('circle')) {
            test += '2'
        }
    }
    if (test === '111' || test === '222') return true;    
    return false;
}

function columnChecker(index) {
    let test = '';
    for (let i = index; i < (index + 7); i += 3) {
        if (cells[i].classList.contains('cross')) {
            test += '1';
        } else if (cells[i].classList.contains('circle')) {
            test += '2'
        }
    }
    if (test === '111' || test === '222') return true;    
    return false;
}

function diagonalChecker() {
    let test = '';
    for (let i = 0; i < 9; i += 4) {
        if (cells[i].classList.contains('cross')) {
            test += '1';
        } else if (cells[i].classList.contains('circle')) {
            test += '2';
        }
    }
    if (test === '111' || test === '222') return true;

    test = '';
    for (let i = 2; i < 7; i += 2) {
        if (cells[i].classList.contains('cross')) {
            test += '1';
        } else if (cells[i].classList.contains('circle')) {
            test += '2';
        }
        console.log(test);
        
    }
    
    if (test === '111' || test === '222') return true;    
    return false;
}