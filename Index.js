// let x=5;
// let y=6;
// let z=x+y;
// console.log(z);

// const x=5;
// const y=6;
// const z=x+y;
// console.log(z);

// Variables declared with let have Block Scope
// ES6 introduced the two new JavaScript keywords: let and const.
// These two keywords provided Block Scope in JavaScript

// Variables declared with the var keyword can NOT have block scope

// if (new Date().getHours() < 18) {
//   document.getElementById("demo").innerHTML = "Good day!";
// }

if(hour< 18) {
                let greeting = "Good day!";
                  }
console.log(greeting); // error
// The greeting variable is not accessible outside the if block

// Variables declared with the const keyword also have Block Scope

// const PI = 3.14;
// PI = 3.14159; // This will give an error because constants cannot be changed
// console.log(PI);

// You cannot declare a constant with the same name more than once
// const PI = 3.14;
// const PI = 3.14159; // This will give an error
// console.log(PI);

// However, you can create objects and arrays with const, and you can change their properties or elements
// const cars = ["Saab", "Volvo", "BMW"];
// cars[0] = "Toyota"; // This is allowed
// console.log(cars);
