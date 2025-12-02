const board = document.getElementById("board");
const size = 8;
const mineCount = 10;
let grid = [];

function createBoard() {
    let mines = new Set();
    while (mines.size < mineCount) {
        mines.add(Math.floor(Math.random() * size * size));
    }

    for (let i = 0; i < size * size; i++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");

        if (mines.has(i)) {
            cell.dataset.mine = "true";
        }

        cell.addEventListener("click", () => reveal(cell));

        board.appendChild(cell);
        grid.push(cell);
    }
}

function reveal(cell) {
    if (cell.classList.contains("open")) return;

    cell.classList.add("open");

    if (cell.dataset.mine === "true") {
        cell.classList.add("mine");
        alert("Mayına bastın!");
        return;
    }

    let index = grid.indexOf(cell);

    let minesAround = countAdjacentMines(index);
    if (minesAround > 0) {
        cell.textContent = minesAround;
    }
}

function countAdjacentMine
