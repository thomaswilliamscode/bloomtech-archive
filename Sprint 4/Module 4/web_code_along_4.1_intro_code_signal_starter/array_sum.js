function solution(a) {
  // function accepts an array. 
  // function should return the sum of all elements in the array. 
  let sum = a.reduce ( ( total, num ) => {
    return total + num
  }, 0 )
  return sum
}

console.log(solution([]))
console.log(solution([1, 2]))
console.log(solution([2, 4, 8]))
