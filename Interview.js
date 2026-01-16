// Write a function called `reverseString` that takes in a string and returns the reverse of that string. 




// function reverseString(str) {
//   let reversed = "";

//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }

//   return reversed;
// }

// // Example usage
// const input = "React";
// const output = reverseString(input);

// console.log(output); // tcaeR






// Using built-in functions.


// function reverseString(str) {
//   return str.split("").reverse().join("");
// }

// // Example usage
// const input = "React";
// const output = reverseString(input);

// console.log(output); // tcaeR







//  Write a function called `countOccurrences()` that takes in a string and a character and returns the number of occurrences of that character in the string.







// function countOccurrences(str, char) {
//   let count = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] === char) {
//       count++;
//     }
//   }

//   return count;
// }

// // Example usage
// const inputString = "react developer";
// const character = "e";

// const result = countOccurrences(inputString, character);
// console.log(`Occurrences of ${character} are: ${result}`);      // 4








//      Code using built-in methods




// function countOccurrences(str, char) {
//   return str.split(char).length - 1;
// }

// // Example usage
// const inputString = "react developer";
// const character = "e";

// const result = countOccurrences(inputString, character);

// console.log(`Occurrences of ${character} are: ${result}`);

