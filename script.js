const container = document.querySelector(".container");
container.style.display = "flex";
container.style.flexWrap = "wrap";


for (let i = 1; i <= 308; i++) {
  const content = document.createElement("div");
  content.style.width = "50px";
  content.style.height = "50px";
  content.style.backgroundColor = "pink";
  container.appendChild(content);
  content.addEventListener("mouseenter", () => {
    content.style.backgroundColor = "black";
  });
}

const resetButton = document.querySelector("#reset");
resetButton.addEventListener("click", () => {
  container.innerHTML = "";
  const gridResult = Number(prompt("Enter any number: "));
  for (let i = 1; i <= gridResult * gridResult; i++) {
    const content = document.createElement("div");
    content.style.width = "50px";
    content.style.height = "50px";
    content.style.backgroundColor = "pink";
    container.appendChild(content);
    content.addEventListener("mouseenter", () => {
      content.style.backgroundColor = "black";
    });
  }
});

console.log(container);
