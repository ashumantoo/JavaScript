// chunk([1, 2, 3, 4, 5], 2);
// [[1, 2], [3, 4], [5]]

// chunk(["a", "b", "c"], 1);
// [["a"], ["b"], ["c"]]

function chunk(chunkArr, size) {
  currentCount = 0;
  currentArry = [];
  result = [];
  for (let i = 0; i < chunkArr.length; i++) {
    if (currentCount !== size) {
      currentArry.push(chunkArr[i])
      currentCount++
    } else {
      currentArry = [chunkArr[i]];
      currentCount = 1
    }
    if (currentArry.length === size || i == chunkArr.length - 1) {
      result.push(currentArry)
    }
    console.log("Result: ",result)
  }
}


// chunk([1, 2, 3, 4, 5], 4)
// chunk(["a", "b", "c", "d", "e"], 4)