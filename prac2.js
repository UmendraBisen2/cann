// const car = {type:"Fiat", model:"500", color:"white"};
// console.log(car);
//obj
// let car ={type:"fiat", model:"5009", color:"white"};
// console.log(car);


// const person = {
//   firstname: "John",
//   lastname: "Doe",
//   age: 50,
//   eyecolor: "blue"
// };

// person.nationality = "English";
// document.getElementById("demo").innerHTML =
// person.firstname + " is " + person.nationality + "."; 





// const person = {
//                 firstname :"john",
//                 LastName :"Doe",
//                 id:4455,
//                 fullName: function() {
//                                 return this.firstname+" "+this.LastName
//                 }
// };
// console.log(person.fullName());


// const d = new Date();
// document.getElementById("demo").innerHTML = d;


// // above code in correct format repeated below



// const d = new Date();
// console.log(d);




// new Date()
// new Date(date string)

// new Date(year,month)
// new Date(year,month,day)
// new Date(year,month,day,hours)
// new Date(year,month,day,hours,minutes)
// new Date(year,month,day,hours,minutes,seconds)
// new Date(year,month,day,hours,minutes,seconds,ms)


// const d = new Date(2026, 11, 24, 10);
// console.log(d);

// const d = new Date();
// d.toString();
// console.log(d);

// const d = new Date();
// d.toUTCString();
// console.log(d);


// const d = new Date("2015-03-25");
// console.log(d);

// const d = new Date("2021-03-25");
// d.getFullYear();

// console.log(d);

// const cars =["Mircedes", "BMW", "Audii"];
// console.log(cars);

             
// const cars = ["Saab", "Volvo", "BMW"];
// let car = cars[0];
// console.log(car);  

// const mobile  = ["oop","vivo","samsung"];
// let mob1 = mobile[0];
// console.log(mob1);



// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// let fruit1 = fruits.toString();
// let fruit = fruits[2];
// console.log(fruit);
// console.log(fruit1);

// const person = ["John", "Doe", 46];
// let person1 = person.toString();

// console.log(person1);


// let person =["John", "Doe", 46];
// let person1 = person[1];
// console.log(person1);

// const fruits = new Map([
//   ["apples", 500],
//   ["bananas", 300],
//   ["oranges", 200]
// ]);

// let numb = fruits.get("bananas");
// console.log(numb);

// const fruits = new Map([
//                 ["apples", 5003],
//                 ["bananaa", 4003],
//                 ["orandes", 50003],

// ])
// let numb = fruits.get("bananaa");
// console.log(numb);

// Create a Map


// Set Map Values
// fruits.set("apples", 500);


// // Get Map Values
// let numb = fruits.get("apples");
// console.log(numb);

// const fruits = new Map();

// // Set Map Values
// fruits.set("apples", 500);
// fruits.set("bananas", 300);
// fruits.set("oranges", 200);


// fruits.set("apples", 500);
// // fruits.delete("oranges");
// // fruits.clear();
// fruits.has("apples");
// let numb
//  = fruits.get("apples");
// console.log(numb);


// const fruits1 =  new Map() ;
// fruits1.set("mangoes", 6000);
// let numb1 = fruits1.get("mangoes");
// console.log(numb1);


// const fruits1 = new Map();
// fruits1 .set("mangoes", 6000);
// fruits1 .set("grapes", 4000);
// fruits1 .set("peaches" , 2000);
// let numb1 = fruits1.get("grapes");
// console.log(numb1);


// Math.round(4.5);
// console.log(Math.round(4.5));

// Math.ceil(4.2);
// console.log(Math.ceil(4.2));

// Math.floor(4.7);
// console.log(Math.floor(4.7));

// Math.trunc(4.9);
// console.log(Math.trunc(4.9));


// let w = window.innerWidth;
// let h = window.innerHeight;
// console.log(w);
// console.log(h);

// window.open() - open a new window
// window.close() - close the current window
// window.moveTo() - move the current window
// window.resizeTo()
//all examples above to be done in browser console
// - resize the current window

// //function myDisplayer(something) {
//   document.getElementById("demo").innerHTML = something;
// }

// function myCalculator(num1, num2, myCallback) {
//   let sum = num1 + num2;
//   myCallback(sum);
// }

// myCalculator(5, 5, myDisplayer);
// Functions running in parallel with other functions are called asynchronous

// A good example is JavaScript setTimeout()

// "async and await make promises easier to write"

// async makes a function return a Promise

// await makes a function wait for a Promise

// async function myFunction() {
//   return "Hello";
// }
// myFunction().then(
//                 function(value) {console.log(value);}
//                 );

// async function myFunction() {
//                 return "ouo";
// }
// myFunction().then(
//                 function(value) {console.log(value);})          ;

let value = await promise;
console.log(value);
