import { log, find, findAll, create, append, classAdd, allEqual } from '/helper_functions.js';


// global win variable 
let win = false;


// keep track of current color
let color = 'blue'

// find body 
const body = find('body')

// create container div 
const container = create('div')
classAdd ( 'container', container )

append(container, body)


// create ticTakToe Game are div 
const gameDiv = create('div')
classAdd ( 'gameDiv', gameDiv )


append (gameDiv, container)

// create 3 rows of 3 tiles for the game area
function createGameTiles() {
	const row = create('div')
	classAdd( 'row', row )
	
	for (let i = 0; i < 3; i++) {
		const tile = create('div');
		classAdd ( 'tile', tile )
		tile.addEventListener( 'click', () => {
			if (
				tile.style.backgroundColor != 'red' &&
				tile.style.backgroundColor != 'blue'
			) {
				if (color === 'red') {
					tile.style.backgroundColor = 'red';
					colorToggle();
					winCheck()
				} else {
					tile.style.backgroundColor = 'blue';
					colorToggle();
					winCheck()
				}
			}
			
		})
		append(tile, row)
	}
	append (row, gameDiv)
	
}
for (let i = 0; i < 3; i++) {
	createGameTiles()
}

// style game area tiles, spacing, etc 
gameDiv.style.padding = '15px';

const rows = findAll ( '.row' )

rows.forEach( row => {

	for (let i = 0; i < 3; i++) {
		row.children[i].style.margin = '10px 10px 5px 5px';
	}

})


// create game function 

// function to toggle color variable
function colorToggle() {
	if (color === 'red') {
		color = 'blue'
	} else {
		color = 'red'
	}
}


// create win condition check function 
function winCheck() {
	rowCheck()
}

// function to properly get all game data
function getGameData() {
	let rowsArray = Array.from(rows)
	let answerArray = []

	rowsArray.forEach( row => {
		let rowAnswer = []

		let tiles = row.querySelectorAll('.tile');
		tiles.forEach( tile => {
			let color = tile.style.backgroundColor
			rowAnswer.push(color)
		})
		answerArray.push(rowAnswer)

	})

	return answerArray

}

// row check function 
	function rowCheck() {
		// fail or pass
		let answerArray = []
		let gameData = getGameData()
		for (let i = 0; i < gameData.length; i++) {
			let currentArray = gameData[i]
			if ( currentArray.includes('') ) {
				answerArray.push('pass')
			} else {
				answerArray.push('fail')
			}
		}
		// if fail check for win condition here
		let rowsArray = Array.from(rows);
		log(answerArray)
		for (let i = 0; i < answerArray.length; i++) {
			if (answerArray[i] === 'fail') {
				// check colors here
				let tiles = rowsArray[i].querySelectorAll('.tile');
				tiles = Array.from(tiles);
				let colorsArray = [];
				for (let c = 0; c < tiles.length; c++) {
					let color = tiles[c].style.backgroundColor;
					colorsArray.push(color);
				}
				// check for same color
				let isWin = allEqual(colorsArray);
				win = isWin
				log(win)
			}
		}
	}



// column check function 

// check for grey squares
// check for same color
// if same color, disable clicks on tiles

// diagonal check function 

// check for grey squares
// check for same color
// if same color, disable clicks on tiles



// display winner 

