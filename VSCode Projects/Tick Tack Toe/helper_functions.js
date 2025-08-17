

// helper functions

export function log(string) {
	console.log(string);
}

export function find(string) {
	return document.querySelector(string)
}

export function findAll(string) {
	return document.querySelectorAll(string);
}

export function create(string) {
	return document.createElement(string)
}

export function append(child, parent) {
	return parent.appendChild(child)
}

export function classAdd(className, element) {
	element.classList.add(className)
}
export function allEqual(array) {
	let winColor;
	let test = array.every( value => {
		return value === array[0]
	})
	// if colors are the same, finds winning color
	if (test) {
		winColor = array[0]
		// grab h1
		let h1 = find('h1')
		// logs winning color
		let upperCaseColor = winColor.charAt(0).toUpperCase() + winColor.slice(1)
		h1.textContent = `${upperCaseColor} Wins!!!`
		h1.style.textAlign = 'center'
		return true
	
	} else {
		return false
	}
}

		// since we have a winner, disable clicking on tiles
		// winValue = true
		// i will need to return the winValue
		

		// create button to reset the game 
