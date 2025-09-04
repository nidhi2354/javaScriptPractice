// Count Character Occurrences:
// Question: Given a string, write a function to count the occurrences of each character in the string.
// Example: countCharacters("hello") might return { h: 1, e: 1, l: 2, o: 1 }.

function countCharacters(str) {
  const result = {};

  for (let char of str) {
    result[char] = (result[char] || 0) + 1;
  }
  return result;
}
console.log(countCharacters("programming"));
