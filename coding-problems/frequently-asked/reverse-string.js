function reversestring(str) {
  let output_str = ""
  for (let i = str.length-1; i >= 0; i--) {
    output_str += str[i]
  }
  return output_str
}

console.log(reversestring('hello'))