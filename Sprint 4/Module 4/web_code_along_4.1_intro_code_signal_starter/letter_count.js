function solution(s, letter) {
  // count number of occurences of a letter in a string
  let count = 0;
  let sSplit = s.split('')
  sSplit.forEach ( (char) => {
    if (char === letter) {
      count++
    }
  } )
  return count
}

console.log(solution('this is a test', 's'))
console.log(solution('this is a test', 'z'))
