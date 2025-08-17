// 👉 TASK 1- Test out the following endpoints:
import axios from 'axios'

//  https://dog.ceo/api/breeds/image/random

//  * With Firefox and the Network Tab
//  * With JS using the native fetch [STRETCH]

// setting up createElement function 
function create(string) {
  return document.createElement(string)
}


// 👉 TASK 2- Select the "entry point", the element
// inside of which we'll inject our dog cards 
const entryPoint = document.querySelector('.entry')


// 👉 TASK 3- `dogCardMaker` takes an object and returns a Dog Card.
// Use this function to build a Card, and append it to the entry point.
function dogCardMaker({ imageURL, breed }) {
  // instantiating the elements
  const card = create('div')
  const img = create('img')
  const heading = create('h3')
  /*
    <div class="dog-card">
      <img class="dog-image">
      <h3>
    </div>
  */
  // set class names, attributes and text
  card.classList.add('dog-card')
  img.classList.add('dog-image')
  img.src = imageURL
  heading.textContent = `Breed: ${breed}`

  // create the hierarchy
  entryPoint.appendChild(card)
  card.appendChild(img)
  card.appendChild(heading)

  // add some interactivity
  card.addEventListener('click', (e) => {
    card.classList.toggle('selected')
  })

  return card
}

// dogCardMaker({
// 	imageURL: 'https://images.dog.ceo/breeds/vizsla/n02100583_9969.jpg',
// 	breed: 'vizsla',
// });



const URL = 'https://dog.ceo/api/breeds/image/random';

function findBreed(url) {
  const example = 'https://images.dog.ceo/breeds/';

  // need to .slice URL after exmple.length
  const length = example.length
  let firstSlice = url.slice(length)

  // need to find teh first '/' in the sliced string
  let position = firstSlice.indexOf('/');

  // create a new slice till the first '/' position
  let secondSlice = firstSlice.slice(0, position);

  // return the new slice
  return secondSlice
}

findBreed('https://images.dog.ceo/breeds/hound-afghan/n02088094_5080.jpg')




// 👉 TASK 4- Bring the Axios library into the project using one of two methods:
//    * Traditional way: put another script tag inside index.html (`https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js`)
//    * Projects with npm: install it with npm and import it into this file

function dogCard() {
  axios
		.get(URL)
		.then((res) => {
			let { data } = res;
			let { message, status } = data;
			// set breed = findBreed Function
			let breed = findBreed(message);
			console.log(data);
      if (!status) {
      } else {
        const card = dogCardMaker({ imageURL: message, breed: breed });
      }
			
		})
		.catch((error) => {
			// console.error(error);
      console.log('404');
		})
		.finally(() => {
		});
}



// 👉 TASK 5- Fetch dogs from `https://dog.ceo/api/breed/{breed}/images/random/{number}`
//    * ON SUCCESS: use the data to create dogCards and append them to the entry point
//    * ON FAILURE: log the error to the console
//    * IN ANY CASE: log "done" to the console


// 👉 (OPTIONAL) TASK 6- Wrap the fetching operation inside a function `getDogs`
// that takes a breed and a count (of dogs)

for (let i = 0; i < 12; i++) {
  dogCard()
}


// 👉 (OPTIONAL) TASK 7- Put a button in index.html to 'get dogs' and add a click
// event listener that executes `getDogs`
const container = document.querySelector('.container')

let button = create('button')
button.textContent = 'Get More Doggos'

button.style.marginTop = '20px'
container.appendChild(button)

button.addEventListener( 'click', () => {
  for (let i = 0; i < 12; i++) {
		dogCard();
	}
})

// 👉 (OPTIONAL) TASK 8- Import the breeds from `breeds.js`
// and loop over them, fetching a dog at each iteration
