function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function randomRGB(){
    return `rgb(${getRandomInt(256)},${getRandomInt(256)},${getRandomInt(256)})`;

    `rgb(${Math.floor(r)},${Math.floor(g)},${Math.floor(b)})`
}

const container = document.querySelector("#container");

function drawGrid(n=16, width=800){
    container.replaceChildren();
    container.style['width'] = `${width}px`;
    for(let i=0; i<(n*n); i++) {
        let gridCell = document.createElement("div");
        // styling grid cell
        gridCell.style['background-color'] = randomRGB();
        gridCell.style['width'] = `${Math.floor(width/n)}px`;
        gridCell.style['height'] = `${Math.floor(width/n)}px`;
        // hover effect
        gridCell.addEventListener("mouseover", () => {
            gridCell.style['background-color'] = randomRGB();
        });
        container.appendChild(gridCell);
    }
}

function promptGridSize(){
    let n = prompt("Enter a grid size, e.g. 5");
    return n;
}

// Button functionality

const button = document.querySelector("#prompt-button");
button.addEventListener("click", ()=>drawGrid(promptGridSize()));

// Initialization

drawGrid();