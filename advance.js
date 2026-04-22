//Strict mode
"use strict";

//Functions Masterclass
// function add_numbs(num1, num2) {
//     return num1 + num2;
// }

// console.log(`The sum is: ${add_numbs(5, 10)}`); // The sum is: 15

 function add(a, b) {
     return a + b;
 }

// function multiply(a, b) {
//     return a * b;
// }   

// function calculate(a, b, operation) {
//     return operation(a, b);
// }

let ArrowCalc = (a, b, operation) => operation(a, b);
console.log(`The arrow function result of addition is: ${ArrowCalc(5, 10, add)}`); // The result of addition is: 15

// console.log(`The result of addition is: ${calculate(5, 10, add)}`); // The result of addition is: 15
// console.log(`The result of multiplication is: ${calculate(5, 10, multiply)}`); // The result of multiplication is: 50


// //arrow function

// let addition = (a, b) => a + b; //same as function addition (a, b) { return a + b; }
// let multiplication = (a, b) => a * b;
// console.log(`The arrow function result of addition is: ${addition(5, 10)}`); // The result of addition is: 15
// console.log(`The arrow function result of multiplication is: ${multiplication(5, 10)}`); // The result of multiplication is: 50

//Arrays MAsterclass
// const fnames = ["Kemar", "John", "Sarah", "Emily", "Michael"];
// console.log(fnames); // Original array: Kemar,John,Sarah,Emily,Michael

// //Array is ordered
// const kemgeezyData = [
//     "Kemar",
//     25,
//     "Software Developer",
//     ["JavaScript", "Python", "C++"],
//     { city: "Kingston", country: "Jamaica" }
// ];
// console.log(kemgeezyData); // Original array: Kemar,25,Software Developer,JavaScript,Python,C++,Kingston,Jamaica

// //Object is unordered
// const kemgeezyObj = {
//     name: "Kemar",
//     age: 25,
//     birthYear: 1993,
//     occupation: "Software Developer",
//     skills: ["JavaScript", "Python", "C++"],
//     location: { city: "Kingston", country: "Jamaica" },
//     calcAge: function() {
//         return new Date().getFullYear() - this.birthYear;
//     }
// };
// console.log(kemgeezyObj.location.country); // Original object: Kemar,25,Software Developer,JavaScript,Python,C++,Kingston,Jamaica
// console.log(kemgeezyObj.calcAge()); // Original object: Kemar,25,Software Developer,JavaScript,Python,C++,Kingston,Jamaica

//Loops Masterclass
//  for (let i = 0; i < 5; i++) {
//      console.log(`Iteration ${i + 1}`);
//  }

// for (let i = 0; i < kemgeezyData.length; i++) {    
//     if (typeof kemgeezyData[i] === "object") {
//         for (let key in kemgeezyData[i]) {
//             console.log(` Object:  ${key}: ${kemgeezyData[i][key]}`);
//         }
//     } else {
//         console.log(`Element at index ${i}: ${kemgeezyData[i]}`);
//     }
// }