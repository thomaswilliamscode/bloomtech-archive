function solution(numerator, denominator) {
  // if den = 0 return 0
  // else return num / den
  return (denominator === 0) ? 0 : (numerator/ denominator);
}

console.log(solution(2, 3))
console.log(solution(2, 0))
