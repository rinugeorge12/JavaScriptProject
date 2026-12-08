// Global scope
let name1 = "Rinu";

function greet() {
  console.log(name1); // Accessible inside the function
}

greet();
console.log(name1); // Accessible outside the function

// Function scope
function addition() {
  var message = "hello";
  console.log(message); // Accessible inside the function
}

addition();
// console.log(message); // ReferenceError: message is not defined

// Block scope
{
  let age = 25;
  console.log(age); // Accessible inside the block
}

// console.log(age); // ReferenceError: age is not defined