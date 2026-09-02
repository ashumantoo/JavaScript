//for given two string check wheather they are anagram to each other
//two words have same length and same characters

// Brut force solution
function checkAnagram2(str1, str2) {
  if (str1.length !== str2.length) {
    return false
  }

  for (let i = 0; i < str1.length; i++) {
    if (str2.includes(str1[i])) {
      return true
    } else {
      return false
    }
  }
}

function checkAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false
  }

  str1 = str1.split("").sort().join("").toLowerCase();
  str2 = str2.split("").sort().join("").toLowerCase();

  return str1 === str2;
}

// const result = checkAnagram('listen', 'silent');
const result = checkAnagram2('listen', 'silent');
console.log("Result ----", result);


// Optimized solution
function is_valid_anagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false
  }

  char_freq = {}

  for (let i = 0; i < str1.length; i++) {
    let char = str1[i]
    if (char_freq.hasOwnProperty(char)) {
      char_freq[char] = char_freq[char] + 1
    } else {
      char_freq[char] = 1
    }
  }


  for (let i = 0; i < str2.length; i++) {
    let char = str2[i]
    if (!char_freq.hasOwnProperty(char)) {
      return false
    } else {
      if (char_freq.hasOwnProperty(char) === 0) {
        return false
      } else {
        char_freq[char] -= 1
      }
    }
  }
  return true
  // console.log(char_freq)
}

const result_1 = is_valid_anagram('anagram', 'margana')
// const result_1 = is_valid_anagram('car', 'rat')
console.log("AAAAA_____---", result_1)