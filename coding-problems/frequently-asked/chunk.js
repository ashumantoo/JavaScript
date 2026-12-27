// chunk([1, 2, 3, 4, 5], 2);
// [[1, 2], [3, 4], [5]]

// chunk(["a", "b", "c"], 1);
// [["a"], ["b"], ["c"]]

function chunk(chunkArr, size) {
  currentArry = [];
  result = [];
  for (let i = 0; i < chunkArr.length; i++) {
    if (currentArry.length !== size) {
      currentArry.push(chunkArr[i])
    } else {
      result.push(currentArry)
      currentArry = [chunkArr[i]];
    }
    if (i == chunkArr.length - 1) {
      result.push(currentArry)
    }
  }
  return result
}


// const outputData = chunk([1, 2, 3, 4, 5], 1)
const outputData = chunk(["a", "b", "c", "d", "e"], 2)
console.log("Result : ", outputData)