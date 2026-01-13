const container = document.querySelector(".container");
const resetButton = document.querySelector("#reset");

const CONTAINER_SIZE = 960;
const DEFAULT_SIZE = 16;


function createGrid(size) {
  container.innerHTML = "";

  const squareSize = CONTAINER_SIZE / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.style.width = squareSize + "px";
    square.style.height = squareSize + "px";
    square.style.backgroundColor = "pink";

    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = "black";
    });

    container.appendChild(square);
  }
}

createGrid(DEFAULT_SIZE);


resetButton.addEventListener("click", () => {
  const gridResult = Number(prompt("Enter a number between 1 and 100"));

  if (gridResult < 1 || gridResult > 100 || isNaN(gridResult)) {
    alert("Please enter a number between 1 and 100");
    return;
  }

  createGrid(gridResult);
});
