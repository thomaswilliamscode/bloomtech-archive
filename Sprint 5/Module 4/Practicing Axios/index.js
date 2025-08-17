const baseURL = 'https://testing-apis-postman.herokuapp.com'

function del(id) {
	axios.delete(`${baseURL}/api/users/${id}`)
}

axios.get(`${baseURL}/api/users`)
	.then( res => {
		let {data} = res
		data.forEach(person => {
			let {id, name, bio} = person
			if (name === 'Thomas Williams') {
				del(id)
			}
		})
		
	})
	.catch(error => {
		console.log(error)
	})

	axios.get(`${baseURL}/api/users`)
		.then( res => {
			console.log(res)
		})


