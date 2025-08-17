const db = require('../../data/db-config.js')

module.exports = {
  findPosts,
  find,
  findById,
  add,
  remove
}

async function findPosts(user_id) {

  const rows = await db('posts as p')
    .select('p.id as post_id', 'p.contents', 'u.username')
    .join('users as u', 'p.user_id', 'u.id')
    .where('u.id', user_id)
    return rows
	/*

  select 
    p.id as post_id,
    p.contents,
    u.username
from posts as p
join users as u
    on p.user_id = u.id;


    Implement so it resolves this structure:

    [
      {
          "post_id": 10,
          "contents": "Trusting everyone is...",
          "username": "seneca"
      },
      etc
    ]
  */

}

async function find() {

  const users = await db('users as u')
    .select('p.user_id', 'u.username')
    .leftJoin('posts as p', 'p.user_id', 'u.id')
    .count('p.id as post_count')
    .groupBy('u.id')
    return users
	/*
  select
    p.user_id, 
    u.username,
    count(p.id) as post_count
from users as u
left join posts as p
    on p.user_id = u.id
    group by u.id;



    Improve so it resolves this structure:

    [
        {
            "user_id": 1,
            "username": "lao_tzu",
            "post_count": 6
        },
        {
            "user_id": 2,
            "username": "socrates",
            "post_count": 3
        },
        etc
    ]
  */
}

async function findById(id) {
	const row = await db('users as u')
    .select('u.id as user_id', 'username', 'contents', 'p.id as post_id')
    .leftJoin('posts as p', 'u.id', 'p.user_id')
    .where('u.id', id)

    let user_id = row[0].user_id
    let username = row[0].username
    let posts = []

    let post = row.map( (row) => {
      let info = {post_id: row.post_id, contents: row.contents}
      posts.push(info)
    })

    let results = {
      user_id: user_id,
      username: username,
      posts: posts
    }

    return results;
	/*
  select
    u.id as user_id,
    username,
    contents,
    p.id as post_id
from users as u
left join posts as p
    on u.id = p.user_id
    where u.id = 3;


    Improve so it resolves this structure:

    {
      "user_id": 2,
      "username": "socrates"
      "posts": [
        {
          "post_id": 7,
          "contents": "Beware of the barrenness of a busy life."
        },
        etc
      ]
    }
  */
}

function add(user) {
  return db('users')
    .insert(user)
    .then(([id]) => { // eslint-disable-line
      return findById(id)
    })
}

function remove(id) {
  // returns removed count
  return db('users').where({ id }).del()
}
