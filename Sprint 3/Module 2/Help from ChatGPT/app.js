// Question 1:
// Write a JavaScript function called printNames that takes an array of names as an argument and uses the .forEach() method to print each name to the console.

const printNames = array => {
	array.forEach( item => {
	console.log(item)
})
};

// printNames( [ 'Thomas', 'Jess', 'Ruby', 'Abigail', 'Emmy' ] )

// Question 2:
// Write a JavaScript function called calculateSum that takes an array of numbers as an argument and uses the .forEach() method to calculate and return the sum of all the numbers in the array.

// For example, if the array is [1, 2, 3, 4, 5], the function should return 15 (1 + 2 + 3 + 4 + 5).

const calculateSum = array => {
	let answer = 0;
	if ( array.length > 0 ) {
		array.forEach( item => {
			answer += item;
		})
	} else {
		return 'Sorry please provide an array thats not empty. '
	}
	return answer;
}

// Question 3:
// Write a JavaScript function called findEvenNumbers that takes an array of numbers as an argument and uses the .forEach() method to return a new array containing only the even numbers from the original array.

// For example, if the input array is [1, 2, 3, 4, 5], the function should return [2, 4].

// check that is array is an array
// check that array is not empty 
// if array has no empty numbers return special message. 

const findEvenNumbers = array => {
	let evenArray = [];
	if ( Array.isArray(array) && array.length > 0 ) {
		array.forEach( int => {
			let even = int % 2 === 0;
			if ( even ) {
				evenArray.push(int)
			}
		} )
	} else if ( !Array.isArray(array) ) {
		return 'Please enter an array';
	} else if (array.length === 0) {
		return 'Please enter an array with integer values'
	} if ( evenArray.length === 0 ) {
		return 'Please enter some even values'
	} else {
		return evenArray
	}
}

// console.log(findEvenNumbers('yayaya'));

// Question 4:
// Write a JavaScript function called capitalizeNames that takes an array of names as an argument and uses the .forEach() method to capitalize the first letter of each name in the array. The function should modify the original array in place.

// For example, if the input array is ['alice', 'bob', 'charlie'], the function should modify the array to become ['Alice', 'Bob', 'Charlie'].

// things to catch - not an array, not name in array, 

const capitalizeNames = arrayOfNames => {
	if ( !Array.isArray(arrayOfNames) || arrayOfNames.length === 0 ) {
		return []
	}
	let newArray = []
	arrayOfNames.forEach( (name) => {
		let letter = name[0].toUpperCase()
		let rest = name.slice(1)
		let newName = letter + rest
		newArray.push(newName)

	});

	return newArray

}

// console.log(capitalizeNames(['alice', 'bob', 'charlie']));

// Question 5:
// Write a JavaScript function called filterByLength that takes an array of strings and a number as arguments. The function should use the .forEach() method to filter out and return a new array containing only the strings from the original array that have a length greater than the given number.

// For example, if the input array is ['apple', 'banana', 'orange', 'kiwi'] and the number is 5, the function should return ['banana', 'orange'], as these two strings have a length greater than 5.



