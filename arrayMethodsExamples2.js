//for in loop
let fruits = ["Apple", "Orange", "Kiwi", "Grapes"];
for(let index in fruits){
    console.log(index);
}

let students = ["Anu", "Manu", "Chinnu", "Malu"];
for(let index in students){
    console.log(index);
}

//for of loop
for(let fruit of fruits){
    console.log(fruit);
}

//sum 
let numbers = [1, 4, 10, 67, 8];
let sum = 0;
for(let num of numbers){
    sum = sum + num; 
}
console.log(sum);

//divisible by 2
for(let num of numbers){
   if(num % 2 == 0){
        console.log(num);
   }
}
