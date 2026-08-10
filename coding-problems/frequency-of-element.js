// Count Frequency of Elements
// Input
// nums = [1, 2, 2, 3, 1, 4, 2]
// Expected Output
// {1: 2, 2: 3, 3: 1, 4: 1}

function getFrequency(nums) {
  const result = {}
  for (let i = 0; i < nums.length; i++) {
    if (result.hasOwnProperty(nums[i])) {
      result[nums[i]] = Number(result[nums[i]]) + 1;
    } else {
      result[nums[i]] = 1;
    }
  }
  return result;
}


const data = getFrequency([1, 2, 2, 3, 1, 4, 2])
console.log(data)