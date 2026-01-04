const container = document.querySelector("#container");

for (let r = 0; r < 16; r++) {
	const row = document.createElement("div");
	row.classList.add("row");
	row.style.display = 'flex';
	row.style.flexDirection = 'row';
	row.style.flex = '1';

	for (let c = 0; c < 16; c++) {
		const cell = document.createElement("div");
		cell.classList.add("cell");
		cell.style.backgroundColor = randomColor();
		cell.style.flex = '1';
		// cell.style.height = '10px';
		// cell.style.width = '10px';
		row.appendChild(cell);
	}

	container.appendChild(row);
}

function randomColor() {
	const r = Math.floor(Math.random() * (255 + 1));
	const g = Math.floor(Math.random() * (255 + 1));
	const b = Math.floor(Math.random() * (255 + 1));

	return `rgb(${r}, ${g}, ${b})`;
}