console.log('project is up')

// 👉 TASK 1- Select the following elements from the DOM:

// A- BUTTONS
const launchButton = document.querySelector('#launchButton')
const confirmButton = document.querySelector('#confirmButton');
const cancelButton = document.querySelector('#cancelButton');


// B- MESSAGES
const successMessage = document.querySelector('.success');
const failureMessage = document.querySelector('.failure');


// C- MODAL
const modal = document.querySelector('.modal');


// 👉 TASK 2- Demo handling click events on button#launchButton, using:
//  A- HTML inside index.html
//  B- The DOM's element.onclick attribute
launchButton.onclick = function () {
		// console.log('using.onclick')
}
//  C- element.addEventListener('click', callback)
launchButton.addEventListener('click', function (evt) {
	// console.log('using the more modern addEventListener!')
})

// 👉 TASK 3- Create a function that launches!
// It should open the confirmation modal.
function launch() {
	modal.classList.remove('off')
	successMessage.classList.add('off')
	failureMessage.classList.add('off')
}
// Add it as an event listener for click events on the launch button.
launchButton.addEventListener('click', launch)


// 👉 TASK 4- Create a function to confirm the launch.
// It should close the modal and display a success report.
function confirmLaunch() {
	closeModal(modal)
	openModal(successMessage)
}
// Add it as a listener for clicks on the confirmation button.
confirmButton.addEventListener('click', confirmLaunch)
// 👉 TASK 5- Create a function to cancel the launch.
function cancelLaunch() {
	closeModal(modal);
	openModal(failureMessage);
}
// It should close the modal and display a failure report.
// Add it as a listener for clicks on the cancellation button.
cancelButton.addEventListener('click', cancelLaunch)



// 👉 TASK 6- Create a function that closes the modal if
// the user hits the Escape key on their keyboard.
function escapeFunc(event) {
	if (event.key === 'Escape') {
		closeModal(modal)
	}
}
// Add it as an event listener for 'keydown' events on document.
document.addEventListener('keydown', escapeFunc)

// 👉 TASK 7- Add to ALL ELEMENTS ON THE PAGE an event listener for click events.
// It should console.log the target 🎯 of the event.
// It should also console.log the CURRENT target 🧭 of the event.
document.
querySelectorAll('*')
.forEach( element => element.addEventListener('click', event => {
	let target = event.target
	let current = event.currentTarget
	console.log(`
	target is: ${target}
	current is: ${current}
	`)
}) )
// Play with stopPropagation and stopImmediatePropagation.


// 👉 TASK 8- [STRETCH] Create helper functions to make the code
// more readable in tasks 3, 4, 5, 6
function openModal(name) {
	name.classList.remove('off');
}

function closeModal(name) {
	name.classList.add('off');
}

function killReports() {

}


// 👉 TASK 9- [STRETCH] Using the mousemove event on 'document',
document.addEventListener('mousemove',)
// log to the console the X and Y coordinates
// of the mouse pointer, as it moves over the screen.
