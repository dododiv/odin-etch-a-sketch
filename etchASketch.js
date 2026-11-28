function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function randomRGB(){
    return `rgb(${getRandomInt(256)},${getRandomInt(256)},${getRandomInt(256)})`;
}

const container = document.querySelector("#container");
container.style['background-color'] = 'black';

function drawGrid(n, width){
    let mode = document.querySelector('input[name="mode"]:checked').value;
    console.log(mode);
    container.replaceChildren();
    container.style['width'] = `${width}px`;
    for(let i=0; i<(n*n); i++) {
        let gridCell = document.createElement("div");
        // styling grid cell
        if (mode=="sketch"){
            gridCell.style['background-color'] = 'white';
        } else if (mode=="random"){
            gridCell.style['background-color'] = randomRGB();
        }
        gridCell.style['width'] = `${Math.floor(width/n)}px`;
        gridCell.style['height'] = `${Math.floor(width/n)}px`;
        gridCell.style['opacity'] = 1;
        // hover effect
        gridCell.addEventListener("mouseover", () => {
            if (mode=="sketch"){
                if(gridCell.style['opacity']>=0.1){
                    gridCell.style['opacity'] = gridCell.style['opacity'] - 0.1;
                }
            } else if (mode=="random"){
                gridCell.style['background-color'] = randomRGB();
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
var modeRadio = document.getElementById("mode-radio");
var reset = document.getElementById("reset-button");
reset.addEventListener("click", ()=>drawGrid(promptGridSize(), 800));

window.onload = ()=>modeRadio.reset;

// Initialization

drawGrid(20,800);