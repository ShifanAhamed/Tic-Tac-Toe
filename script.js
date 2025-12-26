
let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const statusDiv = document.getElementById("status");

const winningCombinations = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function makeMove(cell, index) {
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  if (checkWinner()) {
    statusDiv.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusDiv.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusDiv.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  return winningCombinations.some(combo =>
    combo.every(index => board[index] === currentPlayer)
  );
}

function resetGame() {
  board.fill("");
  document.querySelectorAll(".cell").forEach(cell => cell.textContent = "");
  currentPlayer = "X";
  gameActive = true;
  statusDiv.textContent = "Player X's turn";
}
