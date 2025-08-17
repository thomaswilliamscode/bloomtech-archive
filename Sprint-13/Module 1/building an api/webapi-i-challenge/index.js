// implement your API here
const express = require('express')
const { find, findById, insert, update, remove } = require('./data/db.js');

const server = express();

server.use(express.json())

server.get( '/', ( req, res ) => {
	res.send('Hello World!')
})

server.get( '/hobbits', ( req, res ) => {
	const hobbits = [
		{
			id: 1,
			name: 'Samwise Gamgee',
		},
		{
			id: 2,
			name: 'Frodo Baggins',
		},
	];
	res.status(200).json(hobbits);
} )

server.listen( 8000, () => {
	console.log('API running on port 8000')
})


// | POST   | /api/users     | Creates a user using the information sent inside the `request body`.   

server.post( '/api/users', ( req, res ) => {
	const { name } = req.body
	const newHobbit = {
		name: name,
	}
	insert(newHobbit)
		.then( (insertedHobbit) => {
			res.status(201).json(insertedHobbit)
		})
		.catch( (error) => {
			console.error('Error inserting user:', error);
			res.status(500).json({ error: 'Error inserting user' });
		})
})


// | GET    | /api/users     | Returns an array of all the user objects contained in the database.      

server.get( '/api/users', async ( req, res ) => {
	const findAll = await find()

	res.status(200).json(findAll)
} )


// | GET    | /api/users/:id | Returns the user object with the specified `id`.                                                                      
server.get('/api/users/:id', async ( req, res ) => {
	const { id } = req.params
	const user = await findById(id)
	res.status(200).json(user)
} )

// | DELETE | /api/users/:id | Removes the user with the specified `id` and returns the deleted user.      

server.delete('/api/users/:id', async (req, res) => {
	const { id } = req.params;
	const removedUser = await remove(id);
	res.status(200).json(removedUser);
});

// | PUT    | /api/users/:id | Updates the user with the specified `id` using data from the `request body`. Returns the modified document, **NOT the original**. 

server.put('/api/users/:id', (req, res) => {
	const { id } = req.params;
	const { body } = req
	// const userUpdate = update(id, body);
	update(id, body).then( (user) => {
		console.log(user)
		res.status(200).json(user);
	})
	
});
