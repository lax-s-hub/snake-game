const board = document.querySelector(".board");

const blochHeight = 30;
const blochWidth = 30;

const cols = Math.floor(board.clientWidth / blochWidth);
const rows = Math.floor(board.clientHeight / blochHeight);

for (let i = 0; i < rows * cols; i++) {
  const block = document.createElement("div");
  block.classList.add("block");
  board.appendChild(block);
}
