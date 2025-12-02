const boardSize = 5;
let tiles = [];

const board = document.getElementById("game-board");
const resetBtn = document.getElementById("resetBtn");

// Create board tiles
function createBoard() {
    board.innerHTML = "";
    tiles = [];

    for (let i = 0; i < boardSize; i++) {
        tiles[i] = [];
        for (let j = 0; j < boardSize; j++) {
            let tile = document.createElement("div");
            tile.classList.add("tile");
            tile.dataset.row = i;
            tile.dataset.col = j;
            tile.addEventListener("click", () => toggle(i, j, true));
            tiles[i][j] = tile;
            board.appendChild(tile);
        }
    }

    makeRandomSolvableBoard();
}

// Toggle one tile on/off
function toggleSingle(r, c) {
    if (r < 0 || c < 0 || r >= boardSize || c >= boardSize) return;
    tiles[r][c].classList.toggle("off");
}

// Toggle a tile and its neighbors
function toggle(r, c, checkWin) {
    toggleSingle(r, c);
    toggleSingle(r - 1, c);
    toggleSingle(r + 1, c);
    toggleSingle(r, c - 1);
    toggleSingle(r, c + 1);

    if (checkWin) checkForWin();
}

// Check if all tiles are white
function checkForWin() {
    for (let row of tiles) {
        for (let tile of row) {
            if (tile.classList.contains("off")) return;
        }
    }
    alert("You win!");
}

// Generate solvable random board
function makeRandomSolvableBoard() {
    for (let i = 0; i < 15; i++) {
        let r = Math.floor(Math.random() * boardSize);
        let c = Math.floor(Math.random() * boardSize);
        toggle(r, c, false);
    }
}

resetBtn.addEventListener("click", createBoard);

// Start the game
createBoard();
