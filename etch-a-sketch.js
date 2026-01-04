let GRIDSIZE = 16;
const container = document.querySelector("#container");

function clearGrid() {
	container.replaceChildren();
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
			cell.addEventListener("mouseenter", (e) => { e.target.style.backgroundColor = "black";});
			cell.addEventListener("mouseleave", (e) => { e.target.style.backgroundColor = randomColor(); });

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