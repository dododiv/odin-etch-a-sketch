function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function randomRGB(){
    return `rgb(${getRandomInt(256)},${getRandomInt(256)},${getRandomInt(256)})`;

    `rgb(${Math.floor(r)},${Math.floor(g)},${Math.floor(b)})`
}

// Filling the canvas with grid of divs

let n_x = 16;
let n_y = 16;

const container = document.querySelector("#container");

for(let i=0; i<(n_x*n_y); i++) {
    let gridCell = document.createElement("div");
    // styling grid cell
    gridCell.style['background-color'] = randomRGB();
    // hover effect
    gridCell.addEventListener("mouseover", () => {
        gridCell.style['background-color'] = randomRGB();
    });
    container.appendChild(gridCell);
}