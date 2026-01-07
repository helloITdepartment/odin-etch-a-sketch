let GRIDSIZE = 16;
const TRAILLENGTH = 30;
let visibleCells = new Set();

const container = document.querySelector("#container");

function clearGrid() {
	container.replaceChildren();
	visibleCells = new Set();
}

function createGrid() {
	for (let r = 0; r < GRIDSIZE; r++) {
		const row = document.createElement("div");
		row.classList.add("row");
		row.style.display = 'flex';
		row.style.flexDirection = 'row';
		row.style.flex = '1';

		for (let c = 0; c < GRIDSIZE; c++) {
			const cell = document.createElement("div");
			cell.classList.add("cell");

			// cell.style.backgroundColor = randomColor();
			cell.style.borderStyle = "solid";
			cell.style.borderColor = "black";
			cell.style.borderWidth = "thin";

			cell.style.flex = '1';
			// cell.style.height = '10px';
			// cell.style.width = '10px';
			cell.addEventListener("mouseenter", () => { 
				cell.style.backgroundColor = "black";
				cell.style.opacity = 1.0;
				visibleCells.add(cell);
			});

			cell.addEventListener("mouseleave", () => { 
				cell.style.backgroundColor = randomColor(); 
				visibleCells.forEach (function(cellInSet) {
  					cellInSet.style.opacity -= 1/TRAILLENGTH;
  					if (cellInSet.style.opacity <= 0) {
  						visibleCells.delete(cellInSet);
  						cellInSet.style.backgroundColor = "white";
  						cellInSet.style.opacity = 1.0;
  					}
				})
			});

			row.appendChild(cell);
		}

		container.appendChild(row);
	}
}

function randomColor() {
	const r = Math.floor(Math.random() * (255 + 1));
	const g = Math.floor(Math.random() * (255 + 1));
	const b = Math.floor(Math.random() * (255 + 1));

	return `rgb(${r}, ${g}, ${b})`;
}

function redrawButton() {
	const btn = document.querySelector("#redraw-button");
	let input = prompt("Grid size", GRIDSIZE);
	console.log(input);
	if (input == null || Number.isNaN(parseInt(input, 10)) || parseInt(input, 10) <= 0) {
		console.log("womp womp");
		return;
	} else {
		GRIDSIZE = parseInt(input, 10);
		console.log(GRIDSIZE);
		clearGrid();
		createGrid();
	}
}

createGrid();