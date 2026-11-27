function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function randomRGB(){
    return `rgb(${getRandomInt(256)},${getRandomInt(256)},${getRandomInt(256)})`;
}

const container = document.querySelector("#container");
container.style['background-color'] = 'black';

function drawGrid(n=16, width=800){
    container.replaceChildren();
    container.style['width'] = `${width}px`;
    for(let i=0; i<(n*n); i++) {
        let gridCell = document.createElement("div");
        // styling grid cell
        //gridCell.style['background-color'] = randomRGB();
        gridCell.style['background-color'] = 'white';
        gridCell.style['width'] = `${Math.floor(width/n)}px`;
        gridCell.style['height'] = `${Math.floor(width/n)}px`;
        gridCell.style['opacity'] = 1;
        // hover effect
        gridCell.addEventListener("mouseover", () => {
            //gridCell.style['background-color'] = randomRGB();
            if(gridCell.style['opacity']>=0){
                gridCell.style['opacity'] = gridCell.style['opacity'] - 0.1;
                console.log(gridCell.style['opacity']);
            }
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