const nums = [1, 3, 6, 2];
let largestNo = 0;

for (let i = 0; i <= nums.length; i++) {
  if (nums[i] > largestNo) {
    largestNo = nums[i];
  }
}

console.log(largestNo);
