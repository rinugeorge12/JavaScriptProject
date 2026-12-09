let arr = [];
let student = ["Jessica", 25, "Playwright"]; // array literal
console.log(student);

let numbers = new Array(10, 20, 30, 40, 50); // not used widely
console.log(numbers);


//array methods
//forEach
let students = ["manu", "anu", "chinnu", "malu"]
let studName = students.forEach(function (name){
    console.log(name);
});
 
let fruits = ["apple", "orange", "kiwi", "grapes"];
fruits.forEach(function (name, index){
    console.log(index, name);
});

//map
let numbers1 = [10, 20, 30, 40, 50];
let mul = numbers1.map(function (num){
    return num*num;
});

console.log(mul);

let students2 = ["Meera", "Aravind", "Janaki", "Midhun"];
let stud = students2.map(function (str){
    return str.toLocaleUpperCase();
});
console.log(stud);

//filter

let numbers3 = [10, 20, 30, 40, 50];
let val = numbers3.filter(function (num){
    return num % 2 == 0;
});
console.log(val);