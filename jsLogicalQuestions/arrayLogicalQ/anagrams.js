// Question: Write a function to determine if two strings are anagrams of each other (contain the same characters with the same frequency, regardless of order).
// Example: areAnagrams("listen", "silent") should return true.

function areAnagrams(str1, str2) {
  // Normalize strings: convert to lowercase and remove non-alphanumeric characters
  const normalizeString = (str) => {
    return str.toLowerCase().replace(/[^a-z0-9]/g, "");
  };

  const normalizedStr1 = normalizeString(str1);
  const normalizedStr2 = normalizeString(str2);

  // Check if lengths are different
  if (normalizedStr1.length !== normalizedStr2.length) {
    return false;
  }

  // Sort characters and compare
  const sortedStr1 = normalizedStr1.split("").sort().join("");
  const sortedStr2 = normalizedStr2.split("").sort().join("");

  return sortedStr1 === sortedStr2;
}

// Example usage:
// console.log(areAnagrams("listen", "silent")); // true
// console.log(areAnagrams("hello", "world")); // false
console.log(areAnagrams("A gentleman", "Elegant man")); // true
